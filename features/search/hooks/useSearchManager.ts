import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSearchSuggestions } from '../services/search.service';

const RECENT_SEARCHES_KEY = 'vibe_shop_recent_searches';
const MAX_RECENT_ITEMS = 5;

export function useSearchManager(searchQuery: string) {
  const [recentSearches, setRecentSearches] = React.useState<string[]>([]);

  // Mengambil data dari localStorage saat client-side hydration selesai
  React.useEffect(() => {
    const stored = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect, @typescript-eslint/no-unused-vars
      try { setRecentSearches(JSON.parse(stored)); } catch (e) { setRecentSearches([]); }
    }
  }, []);

  // Integrasi TanStack Query untuk Mengambil Suggestion & Popular Searches secara realtime
  const { data, isLoading } = useQuery({
    queryKey: ['search-suggestions', searchQuery],
    queryFn: () => fetchSearchSuggestions(searchQuery),
    staleTime: 1 * 60 * 1000, // Fresh selama 1 menit
    gcTime: 5 * 60 * 1000,
  });

  // Fungsi menyimpan riwayat pencarian terakhir ke localStorage
  const saveRecentSearch = (query: string) => {
    if (!query.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, MAX_RECENT_ITEMS);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearRecentSearches = () => {
    localStorage.removeItem(RECENT_SEARCHES_KEY);
    setRecentSearches([]);
  };

  return {
    suggestions: data?.suggestions || [],
    popularSearches: data?.popularSearches || [],
    recentSearches,
    isLoading,
    saveRecentSearch,
    clearRecentSearches,
  };
}