import {
  Card, CardContent, CardDescription, CardHeader,
  CardTitle,
} from '@/components/ui';


export function TermsContent() {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold uppercase tracking-wide">Syarat & Ketentuan Penggunaan</CardTitle>
        <CardDescription className="text-xs">Aturan hukum dasar operasional transaksi jual beli platform digital kami.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-xs text-muted-foreground font-light leading-relaxed">
        <p>
          Dengan melakukan transaksi pembelian produk di situs toko retail kami, Anda dinyatakan telah menyetujui, memahami, dan tunduk pada seluruh regulasi syarat operasional komersial yang berlaku di perusahaan kami.
        </p>
        <p>
          Seluruh konten visual, aset gambar produk, logo brand, tipografi layout, serta baris program kode yang berada di dalam website ini dilindungi hak cipta eksklusif atas kekayaan intelektual (HAKI). Penggandaan komersial sepihak tanpa izin tertulis resmi merupakan pelanggaran hukum berat.
        </p>
      </CardContent>
    </Card>
  );
}