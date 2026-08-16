import { Component, ElementRef, OnInit, computed, effect, inject, signal, viewChild } from '@angular/core';
import { ChatMessage } from '../../core/models/chat.model';
import { ChatService } from '../../core/services/chat.service';
import { ConversationService } from '../../core/services/conversation.service';
import { ChatComposerComponent } from './chat-composer/chat-composer.component';
import { ChatMessageComponent } from './chat-message/chat-message.component';
import { WelcomeScreenComponent } from './welcome-screen/welcome-screen.component';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [WelcomeScreenComponent, ChatMessageComponent, ChatComposerComponent],
  templateUrl: './chat.component.html',
})
export class ChatComponent implements OnInit {
  private readonly conversationService = inject(ConversationService);
  private readonly chatService = inject(ChatService);

  protected readonly messages = computed(() => this.conversationService.activeConversation()?.messages ?? []);
  protected readonly sending = signal(false);

  private readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  private readonly pendingPrompts = new Map<string, string>();

  constructor() {
    effect(() => {
      this.messages();
      queueMicrotask(() => this.scrollToBottom());
    });
  }

  ngOnInit(): void {
    this.conversationService.ensureActiveConversation();
  }

  onSuggestion(text: string): void {
    this.handleSend(text);
  }

  onSend(text: string): void {
    this.handleSend(text);
  }

  retryMessage(message: ChatMessage): void {
    const prompt = this.pendingPrompts.get(message.id);
    if (!prompt) return;
    const conversationId = this.conversationService.ensureActiveConversation();
    this.conversationService.updateMessage(conversationId, message.id, { loading: true, error: false, content: '' });
    this.sending.set(true);
    this.dispatch(conversationId, message.id, prompt);
  }

  private handleSend(text: string): void {
    const conversationId = this.conversationService.ensureActiveConversation();

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    this.conversationService.addMessage(conversationId, userMessage);
    this.conversationService.renameIfUntitled(conversationId, text);

    const assistantId = crypto.randomUUID();
    const placeholder: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      loading: true,
    };
    this.conversationService.addMessage(conversationId, placeholder);
    this.pendingPrompts.set(assistantId, text);

    this.sending.set(true);
    this.dispatch(conversationId, assistantId, text);
  }

  private dispatch(conversationId: string, assistantMessageId: string, prompt: string): void {
    this.chatService.sendMessage(prompt).subscribe({
      next: (response) => {
        this.conversationService.updateMessage(conversationId, assistantMessageId, {
          content: response,
          loading: false,
        });
        this.sending.set(false);
      },
      error: (err: unknown) => {
        const friendlyMessage =
          (err as { friendlyMessage?: string })?.friendlyMessage ??
          (err as Error)?.message ??
          'Oops! Our shopping assistant is temporarily unavailable.';
        this.conversationService.updateMessage(conversationId, assistantMessageId, {
          content: friendlyMessage,
          loading: false,
          error: true,
        });
        this.sending.set(false);
      },
    });
  }

  private scrollToBottom(): void {
    const el = this.scrollContainer()?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }
}
