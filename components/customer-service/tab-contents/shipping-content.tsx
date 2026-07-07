import {
  Card, CardContent, CardDescription, CardHeader,
  CardTitle,
} from '@/components/ui';


export function ShippingContent() {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold uppercase tracking-wide">Informasi Pengiriman</CardTitle>
        <CardDescription className="text-xs">Mitra logistik ekspedisi dan estimasi waktu hantaran.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border border-border/60 rounded-lg bg-card space-y-1.5">
            <h4 className="font-bold text-xs text-foreground uppercase tracking-wide">Pengiriman Reguler / Cargo</h4>
            <p className="text-xs text-muted-foreground font-light">Menggunakan J&T, JNE, dan SiCepat. Estimasi tiba pulau Jawa 1-3 hari kerja, luar pulau Jawa 3-7 hari kerja sesuai zona wilayah kurir.</p>
          </div>
          <div className="p-4 border border-border/60 rounded-lg bg-card space-y-1.5">
            <h4 className="font-bold text-xs text-foreground uppercase tracking-wide">Pengiriman Instant / Same Day</h4>
            <p className="text-xs text-muted-foreground font-light">Tersedia via GoSend dan GrabExpress untuk wilayah cakupan jadetabek. Order wajib masuk sebelum pukul 14.00 WIB untuk pemrosesan di hari yang sama.</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground font-light leading-relaxed pt-2">
          * Keterlambatan pengiriman yang disebabkan oleh kendala teknik operasional kurir di lapangan (seperti cuaca ekstrem atau overload musim liburan) berada di luar kendali langsung pihak kami, namun tim CS kami berkomitmen penuh mendampingi proses monitoring berkala ke pihak ekspedisi terkait.
        </p>
      </CardContent>
    </Card>
  );
}