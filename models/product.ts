/**
 * Product Model
 * Defines all product-related types and interfaces
 */

export interface ColorVariant {
  color: string;
  hex: string;
  image?: string;
}

export interface SizeVariant {
  size: 'S' | 'M' | 'L' | 'XL';
}

export interface ProductVariant {
  color: string;
  size: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  categories: string[];
  images: string[];
  colors: ColorVariant[];
  sizes: SizeVariant[];
  variants: ProductVariant[];
  rating: number;
}

export interface ProductFilterParams {
  categories?: string[];
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  minRating?: number;
  sortBy?: 'newest' | 'popular' | 'price_asc' | 'price_desc' | 'rating';
  search?: string;
  page?: number;
  limit?: number;
}
