import {
  Card, CardContent, CardDescription, CardHeader,
  CardTitle,
} from '@/components/ui';


export function PrivacyContent() {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold uppercase tracking-wide">Kebijakan Privasi</CardTitle>
        <CardDescription className="text-xs">Bagaimana kami mengelola dan melindungi data pribadi keamanan digital Anda.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-xs text-muted-foreground font-light leading-relaxed">
        <p>
          Kami sangat menghargai privasi informasi data sensitif Anda. Semua data yang dikumpulkan pada platform e-commerce kami (seperti nama lengkap, alamat pengiriman, nomor telepon, alamat email, serta catatan transaksi pembayaran) hanya digunakan eksklusif untuk kepentingan validasi pengiriman paket, pemrosesan pesanan, serta peningkatan personalisasi layanan belanja Anda.
        </p>
        <p>
          Kami menerapkan sistem enkripsi berlapis (SSL/TLS) keamanan bersertifikat internasional untuk memastikan data transaksi finansial kartu kredit ataupun virtual account Anda tidak disalahgunakan atau diakses secara ilegal oleh pihak ketiga yang tidak bertanggung jawab.
        </p>
      </CardContent>
    </Card>
  );
}