import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product, ProductFilters } from '../models/product.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiService);

  getProducts(): Observable<Product[]> {
    return this.api.get<Product[]>('/api/products');
  }

  getProductById(id: number): Observable<Product> {
    return this.api.get<Product>(`/api/products/${id}`);
  }

  searchProducts(filters: ProductFilters): Observable<Product[]> {
    return this.api.get<Product[]>('/api/products/search', {
      keyword: filters.keyword,
      maxPrice: filters.maxPrice,
    });
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.api.post<Product>('/api/products', product);
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.api.put<Product>(`/api/products/${id}`, product);
  }

  deleteProduct(id: number): Observable<string> {
    return this.api.delete<string>(`/api/products/${id}`);
  }
}
