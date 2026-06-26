import { SearchSuggestionResponse } from '../types/search.type';
import productsData from '@/data/products.json';

export const fetchSearchSuggestions = async (query: string): Promise<SearchSuggestionResponse> => {

  if (!query) {
    return {
      suggestions: [],
      popularSearches: ['Kaos Oversize', 'Celana Chino Slim', 'Jaket Bomber Waterproof', 'Kemeja Linen'],
    };
  }

  // Simulasi delay jaringan
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const lowerCaseQuery = query.toLowerCase();

  const filtered = productsData.filter((p) => {
    // 1. Cek kecocokan pada Nama Produk
    const matchName = p.name.toLowerCase().includes(lowerCaseQuery);

    // 2. Cek kecocokan pada Deskripsi Produk (Opsional, jika ada properti p.description)
    const matchDescription = p.description 
      ? p.description.toLowerCase().includes(lowerCaseQuery) 
      : false;

    // 3. FIX: Cek kecocokan di dalam Array Categories menggunakan .some()
    const matchCategories = p.categories.some((category) =>
      category.toLowerCase().includes(lowerCaseQuery)
    );

    // Kembalikan true jika salah satu kondisi di atas terpenuhi
    return matchName || matchDescription || matchCategories;
  });

  // Pastikan memetakan/map data jika struktur data JSON berbeda dengan type 'suggestions' Anda
  return {
    suggestions: filtered, 
    popularSearches: ['Kaos Oversize', 'Celana Chino Slim', 'Jaket Bomber Waterproof'],
  };
};