import type { Product } from '../types/product.type';
import productsData from '@/data/products.json';
import { ProductFilterParams, SizeVariant } from '../types/product.type';


// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));


export async function fetchProductsByIds(ids: string[]): Promise<Product[]> {
  await delay(300);
  return (productsData as unknown as Product[])
    .filter((p) => ids.includes(p.id))
    .map((p) => ({
      ...p,
      sizes: p.sizes.map((s) => ({ size: s.size as SizeVariant["size"] })),
    }));
}


export async function getProductBySlug(slug:string): Promise<Product | undefined> {
  await delay(300); // Simulate API response time
  const products =
    productsData as Product[];


  return products.find(
    product =>
      product.slug === slug
  );

}


export async function fetchProductsLimit(limit = 8): Promise<Product[]> {
  await delay(300); // Simulate API response time

  const products = productsData as Product[];

  return products.slice(0, limit);
}


export async function fetchProductsInfinite(page = 1, limit = 8, filters?: ProductFilterParams):
Promise<{
  data: Product[];
  nextPage?: number;
}> {
  await delay(300);

  console.log("Filters:", filters);
  console.log("Page:", page);
  console.log("Limit:", limit);

  const products = productsData as Product[];

  const start = (page - 1) * limit;
  const end = start + limit;

  const data = products.slice(start, end);

  const hasMore = end < products.length;

  return {
    data,
    nextPage: hasMore
      ? page + 1
      : undefined,
  };
}


export async function fetchTopDiscountProducts(
  limit = 4
): Promise<Product[]> {

  await delay(300);

  const products = productsData as Product[];


  const discountProducts = products
    .filter(
      (product) =>
        product.discountPrice &&
        product.discountPrice > 0
    )
    .sort(
      (a, b) =>
        a.discountPrice! - b.discountPrice!
    )
    .slice(0, limit);


  return discountProducts;
}