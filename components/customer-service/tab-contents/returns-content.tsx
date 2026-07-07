import {
  Card, CardContent, CardDescription,
  CardHeader, CardTitle
} from '@/components/ui';


export function ReturnsContent() {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold uppercase tracking-wide">Kebijakan Pengembalian & Tukar Size</CardTitle>
        <CardDescription className="text-xs">Kami menjamin kepuasan belanja Anda dengan layanan klaim garansi terstruktur.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground font-light leading-relaxed">
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4 text-xs text-amber-700 dark:text-amber-500 font-medium">
          ⚠️ Batas maksimal pengajuan klaim adalah 3 hari sejak status paket dinyatakan &quot;Diterima&quot; oleh sistem logistik kurir.
        </div>
        <h4 className="font-bold text-foreground text-xs uppercase tracking-wider pt-2">Syarat & Ketentuan Pengembalian:</h4>
        <ul className="list-disc list-inside space-y-2 pl-1 text-xs">
          <li>Tag merk/price tag produk wajib dalam kondisi utuh dan belum dilepas.</li>
          <li>Pakaian belum pernah dicuci, tidak berbau parfum, dan tidak ada noda pemakaian kosmetik/keringat.</li>
          <li>Wajib menyertakan <span className="font-semibold text-foreground">Video Unboxing</span> lengkap tanpa potongan/editan dari awal membuka lakban paket.</li>
        </ul>
        <h4 className="font-bold text-foreground text-xs uppercase tracking-wider pt-2">Mekanisme Tukar Ukuran (Size Exchange):</h4>
        <p className="text-xs">
          Jika ukuran yang Anda pesan kurang pas, penukaran dapat dilakukan selama persediaan stok pengganti masih tersedia. Ongkos kirim pulang-pergi sepenuhnya ditanggung oleh pembeli, kecuali jika kesalahan pengiriman ukuran dilakukan oleh pihak operasional gudang kami.
        </p>
      </CardContent>
    </Card>
  );
}