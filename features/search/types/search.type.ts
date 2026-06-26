interface SearchSuggestionProduct {
  id: string;
  name: string;
  slug: string;
  categories: string[];
  images: string[];
  price: number;
}

export interface SearchSuggestionResponse {
  suggestions: SearchSuggestionProduct[];
  popularSearches: string[];
}