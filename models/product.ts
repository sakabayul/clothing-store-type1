export interface ColorVariant {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  color: ColorVariant;
  size: string;
  stock: number;
}

export interface SizeGuideItem {
  size: string;
  lengthFromShoulder: number;
  chest: number;
  armhole: number;
  sleeveOpening: number;
  sleeveLength: number;
  bottomWidth: number;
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
  variants: ProductVariant[];
  modelWearingSize: string;
  modelHeight: number;
  modelWeight: number;
  infoCare: string[];
  notes: string[];
  sizeGuideTable: SizeGuideItem[];
  sizeGuideImage: string;
  gender: string;
  rating: number;
}

export interface ProductFilterParams {
  categories?: string[];
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  minRating?: number;
  sortBy?: string;
  search?: string;
  page?: number;
  limit?: number;
  gender?: string;
}
