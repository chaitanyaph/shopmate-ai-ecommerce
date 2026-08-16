import { Component, inject } from '@angular/core';
import { UiStateService } from '../../../core/services/ui-state.service';
import { CartViewComponent } from '../cart-view/cart-view.component';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CartViewComponent],
  templateUrl: './cart-drawer.component.html',
})
export class CartDrawerComponent {
  protected readonly uiState = inject(UiStateService);

  close(): void {
    this.uiState.closeCartDrawer();
  }
}
