'use client';

import { useState } from 'react';
import { Plus, MoreVertical, Edit2, Trash2, Check, Home, Briefcase } from 'lucide-react';
import { Badge, Button, Card, CardContent, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AddressForm } from './AddressForm';
import { Address } from '@/types/address';

const INITIAL_ADDRESSES: Address[] = [
  {
    id: "addr_1",
    label: "Rumah Utama",
    receiverName: "Alex Morgan",
    phone: "081234567890",
    provinceId: "31", // DKI Jakarta
    cityId: "3174",  // Jakarta Selatan
    districtId: "317401", // Setiabudi
    subdistrictId: "3174011001", // Karet
    postalCode: "12920",
    fullAddress: "Apartemen Setiabudi SkyGarden, Tower Sky, Lantai 18, Unit 1805. Jl. Rasuna Said Kav. 62",
    notes: "Titip di lobi depan jika tidak ada di tempat",
    isDefault: true,
    type: "HOME"
  },
  {
    id: "addr_2",
    label: "Kantor Menara Sudirman",
    receiverName: "Alex Morgan (GA Dept)",
    phone: "081299998888",
    provinceId: "31", 
    cityId: "3174",  
    districtId: "317402", // Kebayoran Baru
    subdistrictId: "3174021002", // Senayan
    postalCode: "12190",
    fullAddress: "Menara Sudirman, Lantai 24 Ruang B. Jl. Jenderal Sudirman No. Kav 60",
    notes: "Masuk lewat lobi barang belakang, sampaikan ke sekuriti lantai 24",
    isDefault: false,
    type: "OFFICE"
  }
];

export function AddressBookContent() {
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const handleDelete = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const handleOpenEdit = (address: Address) => {
    setEditingAddress(address);
    setIsDialogOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border/60">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Buku Alamat</h1>
          <p className="text-xs sm:text-sm text-muted-foreground font-light">
            Simpan beberapa alamat alternatif untuk mempermudah pengiriman pesanan baju kerja atau kado Anda.
          </p>
        </div>

        {/* Dialog Pemicu Tambah Alamat Baru */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenAdd} size="sm" className="h-10 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm self-start sm:self-auto">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Alamat
            </Button>
          </DialogTrigger>
          <DialogContent className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl border border-border/60 bg-card p-6 text-foreground">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-lg font-black tracking-tight uppercase">
                {editingAddress ? 'Ubah Alamat' : 'Tambah Alamat Baru'}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground font-light">
                Pastikan rincian nama jalan, nomor rumah, dan kode pos diisi dengan akurat demi kelancaran kurir logistik.
              </DialogDescription>
            </DialogHeader>
            <AddressForm 
              initialData={editingAddress} 
              onSuccess={() => setIsDialogOpen(false)} 
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Grid List Kartu Alamat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((address) => {
          return (
            <Card 
              key={address.id} 
              className={`border rounded-2xl transition-all relative overflow-hidden bg-card ${
                address.isDefault 
                  ? 'border-primary shadow-sm ring-1 ring-primary/20' 
                  : 'border-border/60 shadow-xs hover:border-border'
              }`}
            >
              <CardContent className="p-5 space-y-4">
                {/* Baris Atas: Label & Menu Aksi */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {address.type === 'HOME' ? (
                      <Home className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="font-extrabold text-sm text-foreground tracking-tight">{address.label}</span>
                    {address.isDefault && (
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-transparent text-[10px] font-bold rounded-md px-1.5 py-0.5">
                        Utama
                      </Badge>
                    )}
                  </div>

                  {/* Dropdown Menu Titik Tiga */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="rounded-xl border border-border/60 bg-card text-foreground">
                      <DropdownMenuItem onClick={() => handleOpenEdit(address)} className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60">
                        <Edit2 className="h-3.5 w-3.5 text-muted-foreground" /> Ubah Alamat
                      </DropdownMenuItem>
                      {!address.isDefault && (
                        <>
                          <DropdownMenuItem onClick={() => handleSetDefault(address.id)} className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60">
                            <Check className="h-3.5 w-3.5 text-emerald-500" /> Jadikan Utama
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(address.id)} className="text-xs font-semibold gap-2 text-destructive focus:text-destructive cursor-pointer focus:bg-destructive/5">
                            <Trash2 className="h-3.5 w-3.5" /> Hapus Alamat
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Tengah: Nama Penerima & Info Kontak */}
                <div className="space-y-1">
                  <p className="text-sm font-bold text-foreground tracking-tight">{address.receiverName}</p>
                  <p className="text-xs text-muted-foreground font-light">{address.phone}</p>
                </div>

                {/* Bawah: Deskripsi Alamat Lengkap */}
                <div className="text-xs space-y-1.5 leading-relaxed text-muted-foreground font-light">
                  <p className="line-clamp-3">{address.fullAddress}, {address.postalCode}</p>
                  {address.notes && (
                    <p className="text-[11px] text-amber-600 bg-amber-500/5 border border-amber-500/10 px-2.5 py-1 rounded-lg italic">
                      Catatan: {address.notes}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}