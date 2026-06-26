import { Button } from '@/components/ui'; //Butuh Components dari Shadcn UI
import { History, TrendingUp, ArrowRight } from 'lucide-react';

interface SearchMetaDataProps {
  recentSearches: string[];
  popularSearches: string[];
  onSelectKeyword: (keyword: string) => void;
  onClearRecent: () => void;
}

export function SearchMetaData({
  recentSearches,
  popularSearches,
  onSelectKeyword,
  onClearRecent,
}: SearchMetaDataProps) {
  return (
    <>
      {/* Riwayat Pencarian Terakhir */}
      {recentSearches.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <History className="h-3.5 w-3.5" /> Pencarian Terakhir
            </h4>
            <Button
              type="button"
              variant="ghost"
              onClick={onClearRecent}
              className="h-auto text-destructive"
            >
              Hapus Semua
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {recentSearches.map((item, idx) => (
              <Button
                key={idx}
                variant="ghost"
                onClick={() => onSelectKeyword(item)}
                className="bg-muted/40"
              >
                <span>{item}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Rekomendasi Terpopuler */}
      <div className="space-y-2">
        <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5" /> Rekomendasi Populer
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {popularSearches.map((item, idx) => (
            <Button
              key={idx}
              variant="outline"
              onClick={() => onSelectKeyword(item)}
              className="flex justify-between group transition-all"
            >
              <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">{item}</span>
              <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-primary transition-all transform -translate-x-1 group-hover:translate-x-0" />
            </Button>
          ))}
        </div>
      </div>
    </>
  );
};