'use client';

import Image from 'next/image';
import { FileText, Ruler, Info, ShieldAlert } from 'lucide-react';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui';

// Struktur Data Mocking/Prop untuk keperluan operasional retail fashion
interface SizeGuideItem {
  size: string;
  lengthFromShoulder: number;
  chest: number;
  armhole: number;
  sleeveOpening: number;
  sleeveLength: number;
  bottomWidth: number;
}

interface ProductTabsProps {
  description: string;
  modelWearingSize: string;
  modelHeight: number;
  modelWeight: number;
  notes: string[];
  infoCare: string[];
  sizeGuideData?: SizeGuideItem[];
  sizeGuideImage: string;
}

// Data default operasional jika data dari API belum di-map penuh
const defaultSizeGuide: SizeGuideItem[] = [
  { size: 'S', lengthFromShoulder: 68, chest: 100, armhole: 46, sleeveOpening: 18, sleeveLength: 22, bottomWidth: 50 },
  { size: 'M', lengthFromShoulder: 70, chest: 104, armhole: 48, sleeveOpening: 19, sleeveLength: 23, bottomWidth: 52 },
  { size: 'L', lengthFromShoulder: 72, chest: 108, armhole: 50, sleeveOpening: 20, sleeveLength: 24, bottomWidth: 54 },
  { size: 'XL', lengthFromShoulder: 74, chest: 114, armhole: 53, sleeveOpening: 21, sleeveLength: 25, bottomWidth: 57 },
];

export function ProductTabs({
  description,
  modelWearingSize,
  modelHeight,
  modelWeight,
  notes,
  infoCare,
  sizeGuideData = defaultSizeGuide,
  sizeGuideImage
}: ProductTabsProps) {
  return (
    <div className="w-full mt-12 border-t border-border/60 px-2 py-4 sm:px-4 sm:py-6 bg-background rounded-xl">
      <Tabs defaultValue="detail" className="w-full">
        {/* Tab Headers */}
        <TabsList className="grid w-full max-w-md grid-cols-2 bg-muted/60 p-1 rounded-xl">
          <TabsTrigger value="detail" className="flex items-center gap-2 font-bold !text-xs uppercase tracking-wider transition-all">
            <FileText className="h-4 w-4" />
            Detail Produk
          </TabsTrigger>
          <TabsTrigger value="size-guide" className="flex items-center gap-2 font-bold !text-xs uppercase tracking-wider transition-all">
            <Ruler className="h-4 w-4" />
            Panduan Ukuran
          </TabsTrigger>
        </TabsList>

        {/* ==================== TAB CONTENT: DETAIL PRODUK ==================== */}
        <TabsContent value="detail" className="mt-6 space-y-6 focus-visible:outline-none focus-visible:ring-0">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            {/* Deskripsi & Detail Model */}
            <div className="md:col-span-6 space-y-4">
              <div className="space-y-2">
                <h3 className="font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                  Deskripsi Produk
                </h3>
                <p className="leading-relaxed whitespace-pre-line">
                  {description}
                </p>
              </div>

              {/* Info Proporsi Model */}
              <div className="p-4 rounded-xl border border-border/50 bg-card shadow-sm space-y-2">
                <span className="font-bold uppercase tracking-wider text-foreground block mb-1">Spesifikasi Model:</span>
                <p>Model mengenakan ukuran: <span className="font-semibold text-foreground">{modelWearingSize}</span></p>
                <div className="flex gap-4">
                  <p>Tinggi Model: <span className="font-semibold text-foreground">{modelHeight} cm</span></p>
                  <p>Berat Model: <span className="font-semibold text-foreground">{modelWeight} kg</span></p>
                </div>
              </div>
            </div>

            {/* Info Care & Notes Penting */}
            <div className="md:col-span-6 space-y-4">
              {/* Info & Care */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-primary" />
                  Info & Perawatan
                </h3>
                <ul className="list-disc list-inside space-y-1.5 pl-1">
                  {infoCare.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Catatan Penting E-commerce */}
              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-amber-500" />
                  Catatan Penting
                </h3>
                <ul className="list-disc list-inside space-y-1.5 pl-1">
                  {notes.map((note, idx) => (
                    <li key={idx} className="text-amber-600 dark:text-amber-500/90">{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ==================== TAB CONTENT: SIZE GUIDE ==================== */}
        <TabsContent value="size-guide" className="mt-6 focus-visible:outline-none focus-visible:ring-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Ilustrasi Visual Baju (Kanan - 5 Kolom) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center border border-border/60 rounded-xl bg-muted/50">
              <div className="relative w-full aspect-square max-w-[560px]">
                <Image
                  src={sizeGuideImage}
                  alt="Panduan Pengukuran Pakaian"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  className="object-contain opacity-85 mix-blend-multiply dark:mix-blend-normal"
                />
              </div>
            </div>
            
            {/* Tabel Dimensi (Kiri - 7 Kolom) */}
            <div className="lg:col-span-7 border border-border/80 rounded-xl bg-card shadow-sm overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow className="border-b border-border/80">
                    <TableHead className="font-bold text-center w-14 text-foreground text-xs uppercase tracking-wider">Size</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Length From Shoulder</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Chest</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Armhole</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Sleeve Opening</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Sleeve Length</TableHead>
                    <TableHead className="font-bold text-center text-foreground text-xs">Bottom Width</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sizeGuideData.map((row) => (
                    <TableRow key={row.size} className="border-b border-border/40 text-center hover:bg-muted/30">
                      <TableCell className="font-bold text-primary text-sm bg-muted/20">{row.size}</TableCell>
                      <TableCell className="text-sm">{row.lengthFromShoulder} cm</TableCell>
                      <TableCell className="text-sm">{row.chest} cm</TableCell>
                      <TableCell className="text-sm">{row.armhole} cm</TableCell>
                      <TableCell className="text-sm">{row.sleeveOpening} cm</TableCell>
                      <TableCell className="text-sm">{row.sleeveLength} cm</TableCell>
                      <TableCell className="text-sm">{row.bottomWidth} cm</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="p-3 bg-muted/20 border-t border-border/40 text-[10px] text-foreground italic text-center">
                * Toleransi ukuran ±1-2 cm karena pengukuran manual dan proses produksi massal garment.
              </div>
            </div>

          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}