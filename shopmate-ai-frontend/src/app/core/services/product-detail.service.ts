import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductDetailService {
  readonly selected = signal<Product | null>(null);

  open(product: Product): void {
    this.selected.set(product);
  }

  close(): void {
    this.selected.set(null);
  }
}
