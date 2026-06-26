import { Search } from 'lucide-react';
import { DialogTrigger } from '@/components/ui'; //Butuh Components dari Shadcn UI

export function SearchTrigger() {
  return (
    <DialogTrigger asChild>
      <div className="relative w-full cursor-pointer group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        <div className="w-full h-9 pl-9 pr-4 bg-muted/80 border border-border rounded-xl text-xs text-muted-foreground flex items-center justify-between hover:bg-muted/60 transition-all">
          <span>Cari produk, deskripsi, atau kategori...</span>
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-primary px-1.5 font-mono text-[10px] font-medium text-primary-foreground">
            <span>Ctrl</span>K
          </kbd>
        </div>
      </div>
    </DialogTrigger>
  );
};