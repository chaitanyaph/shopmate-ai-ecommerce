import { FormsModule } from '@angular/forms';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { ProductService } from '../../../core/services/product.service';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { ProductCardSkeletonComponent } from '../../../shared/components/skeleton/product-card-skeleton.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule, ProductCardComponent, ProductCardSkeletonComponent, EmptyStateComponent],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);

  protected readonly allProducts = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);
  protected readonly keyword = signal('');
  protected readonly selectedCategory = signal<string | null>(null);
  protected readonly skeletonRange = Array.from({ length: 8 });

  protected readonly categories = computed(() => {
    const set = new Set(
      this.allProducts()
        .map((p) => p.category)
        .filter((c): c is string => !!c),
    );
    return Array.from(set).sort();
  });

  protected readonly filteredProducts = computed(() => {
    const kw = this.keyword().trim().toLowerCase();
    const category = this.selectedCategory();
    return this.allProducts().filter((p) => {
      const matchesKeyword =
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        (p.brand?.toLowerCase().includes(kw) ?? false) ||
        (p.category?.toLowerCase().includes(kw) ?? false);
      const matchesCategory = !category || p.category === category;
      return matchesKeyword && matchesCategory;
    });
  });

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(false);
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.allProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  toggleCategory(category: string): void {
    this.selectedCategory.set(this.selectedCategory() === category ? null : category);
  }
}
