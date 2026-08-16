import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartDrawerComponent } from '../../features/cart/cart-drawer/cart-drawer.component';
import { ProductDetailModalComponent } from '../../shared/components/product-detail-modal/product-detail-modal.component';
import { ToastContainerComponent } from '../../shared/components/toast/toast-container.component';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    HeaderComponent,
    ToastContainerComponent,
    CartDrawerComponent,
    ProductDetailModalComponent,
  ],
  templateUrl: './shell.component.html',
})
export class ShellComponent {}
