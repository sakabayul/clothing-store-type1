import React from 'react';

import { Button, Input } from '@/components/ui'; //Butuh Components dari Shadcn UI
import { Search, Loader2, X } from 'lucide-react';

interface SearchFormProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export function SearchForm({
  value,
  onChange,
  onSubmit,
  isLoading,
}: SearchFormProps){
  return (
    <form onSubmit={onSubmit} className="p-4 flex items-center gap-2 border-b border-border/60">
      <div className="relative flex-1 items-center">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ketik nama pakaian, merk, atau kategori baju..."
          className="pl-9 h-11"
          autoFocus
        />
        {value && !isLoading && (
          <Button
            type="button" 
            variant="ghost"
            onClick={() => onChange("")}
            className="absolute right-0 top-1"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>
      <Button 
        type="submit" 
        disabled={!value.trim()}
        className="h-11 px-4 font-bold"
      >
        Cari
      </Button>
    </form>
  );
};