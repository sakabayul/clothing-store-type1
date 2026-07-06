import { Package } from 'lucide-react';

export function OrderEmptyState() {
  return (
    <div className="text-center py-16 border border-dashed border-border/80 rounded-lg bg-muted" role="status">
      <Package className="h-10 w-10 mx-auto text-muted-foreground/60 mb-3" aria-hidden="true" />
      <p className="text-sm font-medium text-muted-foreground">Tidak ada riwayat transaksi yang cocok.</p>
    </div>
  );
}