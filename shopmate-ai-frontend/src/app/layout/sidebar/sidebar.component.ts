import { FormsModule } from '@angular/forms';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { ConversationService } from '../../core/services/conversation.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { UiStateService } from '../../core/services/ui-state.service';
import { groupConversationsByRecency } from '../../shared/utils/date-grouping.util';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  protected readonly conversationService = inject(ConversationService);
  protected readonly themeService = inject(ThemeService);
  protected readonly authService = inject(AuthService);
  protected readonly uiState = inject(UiStateService);
  private readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  protected readonly searchTerm = signal('');
  protected readonly profileMenuOpen = signal(false);

  protected readonly groups = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const all = this.conversationService.conversations();
    const filtered = query ? all.filter((c) => c.title.toLowerCase().includes(query)) : all;
    return groupConversationsByRecency(filtered);
  });

  protected readonly initials = computed(() => {
    const name = this.authService.currentUser()?.name.trim() ?? '';
    if (!name) return 'U';
    const parts = name.split(' ').filter(Boolean);
    return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
  });

  startNewChat(): void {
    this.conversationService.createConversation();
    this.router.navigate(['/']);
    this.uiState.closeSidebar();
  }

  selectConversation(id: string): void {
    this.conversationService.selectConversation(id);
    this.router.navigate(['/']);
    this.uiState.closeSidebar();
  }

  deleteConversation(event: Event, id: string): void {
    event.stopPropagation();
    this.conversationService.deleteConversation(id);
  }

  toggleProfileMenu(): void {
    this.profileMenuOpen.update((v) => !v);
  }

  clearConversations(): void {
    this.conversationService.clearAll();
    this.profileMenuOpen.set(false);
  }

  logout(): void {
    this.authService.logout();
    this.cartService.items.set([]);
    this.orderService.orders.set([]);
    this.conversationService.clearAll();
    this.profileMenuOpen.set(false);
    this.router.navigate(['/login']);
  }
}
