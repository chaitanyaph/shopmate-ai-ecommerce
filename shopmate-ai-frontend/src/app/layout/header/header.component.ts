import { toSignal } from '@angular/core/rxjs-interop';
import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { ConversationService } from '../../core/services/conversation.service';
import { ThemeService } from '../../core/services/theme.service';
import { UiStateService } from '../../core/services/ui-state.service';

interface RouteMeta {
  title: string;
  subtitle: string | null;
  showChatActions: boolean;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': { title: 'ShopMate AI', subtitle: 'AI Shopping Assistant', showChatActions: true },
  '/products': { title: 'Products', subtitle: null, showChatActions: false },
  '/cart': { title: 'Your Cart', subtitle: null, showChatActions: false },
  '/orders': { title: 'Your Orders', subtitle: null, showChatActions: false },
};

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  protected readonly uiState = inject(UiStateService);
  protected readonly themeService = inject(ThemeService);
  protected readonly cartService = inject(CartService);
  protected readonly conversationService = inject(ConversationService);
  private readonly router = inject(Router);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split('?')[0].split('/').slice(0, 2).join('/') || '/'),
      startWith(this.router.url),
    ),
    { initialValue: '/' },
  );

  protected readonly routeMeta = computed<RouteMeta>(() => {
    const url = this.currentUrl().startsWith('/products')
      ? '/products'
      : this.currentUrl().startsWith('/orders')
        ? '/orders'
        : this.currentUrl().startsWith('/cart')
          ? '/cart'
          : '/';
    return ROUTE_META[url] ?? ROUTE_META['/'];
  });

  startNewChat(): void {
    this.conversationService.createConversation();
    this.router.navigate(['/']);
  }

  clearChat(): void {
    const id = this.conversationService.activeId();
    if (!id) return;
    this.conversationService.deleteConversation(id);
    this.conversationService.createConversation();
  }
}
