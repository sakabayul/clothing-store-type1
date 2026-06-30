import {  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui';

export function FaqsContent() {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold uppercase tracking-wide">Pertanyaan Sering Diajukan</CardTitle>
        <CardDescription className="text-xs">Jawaban instan untuk kenyamanan belanja Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="faq-1" className="border-b border-border/40">
            <AccordionTrigger className="text-sm font-semibold hover:no-underline text-foreground">Apakah produk yang habis akan di-restock?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground font-light leading-relaxed">
              Sebagian besar produk koleksi basic kami akan diproduksi kembali secara berkala. Anda dapat menekan tombol &quot;Ingatkan Saya&quot; pada detail varian produk untuk mendapatkan notifikasi instan via email saat stok siap dibeli kembali.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-2" className="border-b border-border/40">
            <AccordionTrigger className="text-sm font-semibold hover:no-underline text-foreground">Berapa lama proses pengemasan order?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground font-light leading-relaxed">
              Pembayaran yang terverifikasi sebelum jam 16.00 WIB akan diproses dan diserahkan ke kurir logistik pada hari yang sama. Di luar jam tersebut, paket dikirim esok hari. Tidak ada pengiriman pada hari libur nasional.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="faq-3" className="border-b border-border/40">
            <AccordionTrigger className="text-sm font-semibold hover:no-underline text-foreground">Bagaimana cara melacak nomor resi saya?</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground font-light leading-relaxed">
              Nomor resi otomatis dikirimkan ke email terdaftar atau terupdate di dashboard &quot;Akun Saya &gt; Riwayat Pesanan&quot; dalam waktu maksimal 1x24 jam setelah kurir melakukan pick-up operasional paket.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}