import { Star } from 'lucide-react';
import { formatPrice } from '@/utils';
import type { Product } from '@/models';

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
          {product.name}
        </h1>
        
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20 text-xs font-semibold">
            <Star className="h-3.5 w-3.5 fill-current mr-1" />
            {product.rating.toFixed(1)}
          </div>
          <span className="text-xs text-muted-foreground">• Terjual secara profesional</span>
        </div>
      </div>

      {/* Harga */}
      <div className="p-4 rounded-xl border border-border/80 bg-muted/20 flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Harga Terbaik</span>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-extrabold text-foreground tracking-tight">
            {formatPrice(product.discountPrice || product.price)}
          </span>
          {product.discountPrice && (
            <span className="text-base text-muted-foreground line-through decoration-destructive/80 font-medium">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>

      {/* Deskripsi */}
      <div className="space-y-1.5">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Deskripsi Produk</h3>
        <p className="text-sm text-muted-foreground leading-relaxed font-light">{product.description}</p>
      </div>
    </div>
  );
}