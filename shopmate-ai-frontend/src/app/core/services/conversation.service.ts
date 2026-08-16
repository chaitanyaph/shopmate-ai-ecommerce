import { Injectable, computed, effect, signal } from '@angular/core';
import { ChatMessage, Conversation } from '../models/chat.model';

const STORAGE_KEY = 'shopmate_conversations';

@Injectable({ providedIn: 'root' })
export class ConversationService {
  readonly conversations = signal<Conversation[]>(this.load());
  readonly activeId = signal<string | null>(this.conversations()[0]?.id ?? null);

  readonly activeConversation = computed(
    () => this.conversations().find((c) => c.id === this.activeId()) ?? null,
  );

  constructor() {
    effect(() => this.persist(this.conversations()));
  }

  ensureActiveConversation(): string {
    if (this.activeId() && this.conversations().some((c) => c.id === this.activeId())) {
      return this.activeId()!;
    }
    return this.createConversation();
  }

  createConversation(): string {
    const conversation: Conversation = {
      id: crypto.randomUUID(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.conversations.update((list) => [conversation, ...list]);
    this.activeId.set(conversation.id);
    return conversation.id;
  }

  selectConversation(id: string): void {
    this.activeId.set(id);
  }

  deleteConversation(id: string): void {
    this.conversations.update((list) => list.filter((c) => c.id !== id));
    if (this.activeId() === id) {
      this.activeId.set(this.conversations()[0]?.id ?? null);
    }
  }

  clearAll(): void {
    this.conversations.set([]);
    this.activeId.set(null);
  }

  addMessage(conversationId: string, message: ChatMessage): void {
    this.conversations.update((list) =>
      list.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message], updatedAt: new Date() }
          : c,
      ),
    );
  }

  updateMessage(conversationId: string, messageId: string, patch: Partial<ChatMessage>): void {
    this.conversations.update((list) =>
      list.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) => (m.id === messageId ? { ...m, ...patch } : m)),
            }
          : c,
      ),
    );
  }

  renameIfUntitled(conversationId: string, title: string): void {
    this.conversations.update((list) =>
      list.map((c) =>
        c.id === conversationId && c.title === 'New Chat'
          ? { ...c, title: title.slice(0, 48) }
          : c,
      ),
    );
  }

  private load(): Conversation[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Conversation[];
      return parsed.map((c) => ({
        ...c,
        createdAt: new Date(c.createdAt),
        updatedAt: new Date(c.updatedAt),
        messages: c.messages.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })),
      }));
    } catch {
      return [];
    }
  }

  private persist(conversations: Conversation[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }
}
