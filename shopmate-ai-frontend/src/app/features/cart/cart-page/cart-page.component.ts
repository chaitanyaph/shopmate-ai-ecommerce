import { Component } from '@angular/core';
import { CartViewComponent } from '../cart-view/cart-view.component';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CartViewComponent],
  template: `
    <div class="mx-auto flex h-full max-w-2xl flex-col px-4 py-6">
      <app-cart-view />
    </div>
  `,
})
export class CartPageComponent {}
