'use client';

import React from 'react';

import { useRouter } from 'next/navigation';
import { useDebounce } from '@/hooks/useDebounce';
import { searchSchema } from './schema/search.schema';
import { useSearchManager } from './hooks/useSearchManager';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// Import Sub-Components Baru
import { SearchForm } from './components/SearchForm';
import { SearchTrigger } from './components/SearchTrigger';
import { SearchMetaData } from './components/SearchMetaData';
import { SearchSuggestions } from './components/SearchSuggestions';

export function NavbarSearch() {
  const router = useRouter();
  const [isOpen, setIsOpen] = React.useState(false);
  const [inputQuery, setInputQuery] = React.useState('');

  const debouncedQuery = useDebounce(inputQuery, 1000);

  const { suggestions, popularSearches, recentSearches, isLoading, saveRecentSearch, clearRecentSearches } =
    useSearchManager(debouncedQuery);

  // Global Keydown Hotkeys (Ctrl + K)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const executeSearch = (targetQuery: string) => {
    const validation = searchSchema.safeParse({ query: targetQuery });
    if (!validation.success) return;

    const finalQuery = validation.data.query;
    saveRecentSearch(finalQuery);
    setIsOpen(false);
    setInputQuery('');

    router.push(`/products?search=${encodeURIComponent(finalQuery)}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeSearch(inputQuery);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* 1. Trigger Bar */}
      <SearchTrigger />

      {/* 2. Dialog Core */}
      <DialogContent className="p-0 gap-0 w-[calc(100vw-2rem)] !max-w-2xl top-[20%] translate-y-0 overflow-hidden shadow-lg [&>button]:hidden">
        {/* Form Filter Pencarian */}
        <SearchForm value={inputQuery} onChange={setInputQuery} onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Dynamic Suggestion Content Wrapper */}
        <div className="max-h-[380px] overflow-y-auto p-4 space-y-5 custom-scrollbar">
          {/* Keadaan Awal: Query Kosong */}
          {!inputQuery && (
            <SearchMetaData
              recentSearches={recentSearches}
              popularSearches={popularSearches}
              onSelectKeyword={executeSearch}
              onClearRecent={clearRecentSearches}
            />
          )}

          {/* Keadaan Mengisi: Ditemukan Data */}
          {inputQuery && suggestions.length > 0 && (
            <SearchSuggestions
              suggestions={suggestions}
              onSelectProduct={(name, slug) => {
                saveRecentSearch(name);
                setIsOpen(false);
                router.push(`/products/${slug}`);
              }}
            />
          )}

          {/* Keadaan Mengisi: Kosong (Not Found) */}
          {inputQuery && !isLoading && suggestions.length === 0 && (
            <div className="text-center py-8 space-y-1">
              <p className="text-sm font-bold text-foreground">Produk Tidak Ditemukan</p>
              <p className="text-xs text-muted-foreground font-light max-w-xs mx-auto">
                Tidak ada produk dengan kata kunci &quot;{inputQuery}&quot;. Tekan enter untuk mencari di seluruh
                katalog toko.
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
