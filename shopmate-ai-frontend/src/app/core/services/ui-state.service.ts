import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UiStateService {
  readonly sidebarOpen = signal(false);
  readonly cartDrawerOpen = signal(false);

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  openCartDrawer(): void {
    this.cartDrawerOpen.set(true);
  }

  closeCartDrawer(): void {
    this.cartDrawerOpen.set(false);
  }

  toggleCartDrawer(): void {
    this.cartDrawerOpen.update((v) => !v);
  }
}
