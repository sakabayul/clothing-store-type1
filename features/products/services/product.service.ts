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


export async function fetchProductsInfinite(
  page = 1,
  limit = 8,
  filters?: ProductFilterParams
): Promise<{
  data: Product[];
  nextPage?: number;
}> {
  await delay(300);
  const products = productsData as Product[];
  let filteredProducts = [...products];


  /**
   * SEARCH
   */
  if (filters?.search) {
    const keyword = filters.search.toLowerCase();

    filteredProducts =
      filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.categories?.some(category => category.toLowerCase().includes(keyword))
      );
  }


  /**
   * CATEGORY
   */
  if (filters?.categories && filters.categories.length > 0) {
    filteredProducts =
      filteredProducts.filter((product) =>
        product.categories.some(category => filters.categories!.includes(category))
      );
  }


  /**
   * PRICE
   */
  if (filters?.minPrice !== undefined) {
    filteredProducts = 
      filteredProducts.filter((product) =>
        product.price >= filters.minPrice!
      );
  }

  if (filters?.maxPrice !== undefined) {
    filteredProducts =
      filteredProducts.filter((product) =>
        product.price <= filters.maxPrice!
      );
  }


  /**
   * SIZE
   */
  if (filters?.sizes && filters.sizes.length > 0) {
    filteredProducts = filteredProducts.filter((product) =>
      product.sizes?.some(item =>
        filters.sizes!.includes(item.size)
      )
    );
  }


  /**
   * SORT
   */
  switch(filters?.sortBy){
    // case "newest":
    //   filteredProducts.sort((a,b) =>
    //     new Date(b.createdAt).getTime()
    //     -
    //     new Date(a.createdAt).getTime()
    //   );
    // break;

    // case "popular":
    //   filteredProducts.sort((a,b)=>
    //     b.sold - a.sold
    //   );
    // break;

    case "price_asc":
      filteredProducts.sort((a,b)=>
        a.price - b.price
      );
    break;

    case "price_desc":
      filteredProducts.sort((a,b)=>
        b.price - a.price
      );
    break;

    case "rating":
      filteredProducts.sort((a,b)=>
        b.rating - a.rating
      );
    break;
  }



  /**
   * PAGINATION
   */
  const start = (page - 1) * limit;

  const end = start + limit;

  const data = filteredProducts.slice(start, end);

  const hasMore = end < filteredProducts.length;

  return {
    data,
    nextPage: hasMore ? page + 1 : undefined,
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
      (a, b) => a.discountPrice! - b.discountPrice!
    )
    .slice(0, limit);


  return discountProducts;
}