import { Product, ProductFilterParams } from '@/models';
import productsData from '@/data/products.json';

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProductsByIds(ids: string[]): Promise<Product[]> {
  await delay(300); // Menyinkronkan response time API simulation
  
  const products = productsData as Product[];

  return products.filter((p) => ids.includes(p.id));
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

export async function getProductsByCategories(
  categories: string[], 
  excludeProductId: string,
  limit: number = 4
): Promise<Product[]> {
  await delay(200); // Simulasi waktu respon API
  
  const products = productsData as Product[];

  return products
    .filter((product) => product.id !== excludeProductId) // 1. Ambil produk selain produk utama saat ini
    .map((product) => {
      const productCategories = product.categories || [];
      // 2. Hitung jumlah kesesuaian kategori (Intersection Count)
      const score = productCategories.filter((cat) => categories.includes(cat)).length;
      return { ...product, score };
    })
    .filter((product) => product.score > 0) // 3. Hanya ambil yang minimal punya 1 kategori yang sama
    .sort((a, b) => b.score - a.score)     // 4. URUTKAN: Score tertinggi/paling sesuai tampil PERTAMA
    .slice(0, limit);                       // 5. Batasi jumlah output demi performa UI (Default: 4)
}

export async function fetchProductsLimit(limit = 8): Promise<Product[]> {
  await delay(300); // Simulate API response time

  const products = productsData as Product[];

  return products.slice(0, limit);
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
   * GENDER (Tambahan Baru)
   */
  if (filters?.gender && filters.gender !== 'all') {
    const targetGender = filters.gender.toLowerCase();
    
    filteredProducts = filteredProducts.filter((product) => 
      // Memeriksa properti gender produk (pastikan di model Product Anda ada field 'gender')
      product.gender?.toLowerCase() === targetGender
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
      // Memeriksa apakah ada salah satu varian produk yang ukurannya cocok dengan filter yang dipilih
      product.variants?.some((variant) => 
        filters.sizes!.includes(variant.size)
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