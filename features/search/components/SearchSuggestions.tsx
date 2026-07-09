import Image from 'next/image';

import { SearchSuggestionResponse } from '../types/search.type';
import { formatPrice, capitalizeFirst } from '@/utils'; //Butuh Utils, buat saja file format.ts lalu taruh fungsi formatPrice dan capitalizeFirst

interface SearchSuggestionsProps {
  suggestions: SearchSuggestionResponse["suggestions"];
  onSelectProduct: (productName: string, slug: string) => void;
}

export function SearchSuggestions({
  suggestions,
  onSelectProduct,
}: SearchSuggestionsProps) {
  return (
    <div className="space-y-2">
      <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
        Produk yang Disarankan
      </h4>
      <div className="space-y-1.5">
        {suggestions.map((product) => (
          <div
            key={product.id}
            onClick={() => onSelectProduct(product.name, product.slug)}
            className="flex items-center justify-between p-2 hover:bg-muted/50 cursor-pointer transition-all border border-transparent hover:border-border"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-muted border border-border overflow-hidden relative shrink-0">
                {product.images?.[0] ? (
                  <Image
                    src={product.images[0] || "/TidakAdaGambar.png"}
                    alt={`${product.name} thumbnail`}
                    width={20}
                    height={20}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-muted-foreground/20 flex items-center justify-center text-[10px] text-muted-foreground">IMG</div>
                )}
              </div>
              <div className="space-y-0.5">
                <p className="text-sm pr-4 font-bold tracking-tight text-foreground line-clamp-1">{product.name}</p>
                <p className="text-xs text-muted-foreground font-light">
                  {Array.isArray(product.categories) ? capitalizeFirst(product.categories.join(', ')) : capitalizeFirst(product.categories)}
                </p>
              </div>
            </div>
            <span className="text-xs font-extrabold text-primary tracking-tight">
              {formatPrice(product.price)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};