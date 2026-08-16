export interface Product {
  id: number;
  name: string;
  description?: string;
  category?: string;
  price: number;
  quantity?: number;
  brand?: string;
  /** Not populated by the backend yet — reserved for a future structured AI response. */
  imageUrl?: string;
  rating?: number;
  originalPrice?: number;
}

export interface ProductFilters {
  keyword?: string;
  maxPrice?: number;
  category?: string;
}
