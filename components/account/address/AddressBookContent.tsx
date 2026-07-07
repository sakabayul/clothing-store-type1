'use client';

import { 
  Badge, Button, Card, CardContent, Dialog, DialogContent, 
  DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui';

import { useState, useEffect } from 'react';
import { UserAddress } from "@/models/user.model";
import { AddressForm } from './AddressForm';
import { Plus, MoreVertical, Edit2, Trash2, Check, Home, Briefcase, Loader2 } from 'lucide-react';
import { findUserAddresses } from '@/features/checkout/services/checkout.service';

export function AddressBookContent() {
  // 1. Inisialisasi state dengan array kosong dan buat state loading
  const [addresses, setAddresses] = useState<UserAddress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<UserAddress | null>(null);

  // 2. Ambil data secara asinkronus di dalam useEffect saat komponen dimuat
  useEffect(() => {
    async function fetchAddresses() {
      try {
        setIsLoading(true);
        const data = await findUserAddresses();
        setAddresses(data || []);
      } catch (error) {
        console.error("Gagal mengambil data alamat:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAddresses();
  }, []);

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const handleDelete = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const handleOpenEdit = (address: UserAddress) => {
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Buku Alamat</h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Simpan beberapa alamat alternatif untuk mempermudah pengiriman pesanan baju kerja atau kado Anda.
          </p>
        </div>

        {/* Dialog Pemicu Tambah Alamat Baru */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleOpenAdd} size="sm" className="h-10 px-4 font-bold !text-xs uppercase tracking-wider bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm self-start sm:self-auto">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Alamat
            </Button>
          </DialogTrigger>
          <DialogContent onInteractOutside={(e) => { e.preventDefault() }} className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto no-scrollbar border border-border/60 bg-card p-6 text-foreground">
            <DialogHeader className="text-left space-y-1">
              <DialogTitle className="text-lg font-black tracking-tight uppercase">
                {editingAddress ? 'Ubah Alamat' : 'Tambah Alamat Baru'}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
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

      {/* 3. Tampilkan Loading State jika data sedang diambil */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-2 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-xs font-medium">Memuat buku alamat...</p>
        </div>
      ) : addresses.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-border rounded-lg">
          <p className="text-sm text-muted-foreground">Belum ada alamat yang disimpan.</p>
        </div>
      ) : (
        /* Grid List Kartu Alamat */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => {
            return (
              <Card 
                key={address.id} 
                className={`py-0 border transition-all relative overflow-hidden bg-card shadow-sm hover:shadow-md ${
                  address.isDefault 
                    ? 'border-primary ring-1 ring-primary/20' 
                    : 'border-border/60 hover:border-border'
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
                        <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-transparent text-[10px] font-bold px-1.5 py-0.5 rounded">
                          Utama
                        </Badge>
                      )}
                    </div>

                    {/* Dropdown Menu Titik Tiga */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-full">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 border border-border/60 bg-card text-foreground shadow-md">
                        <DropdownMenuItem onClick={() => handleOpenEdit(address)} className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60 py-2">
                          <Edit2 className="h-3.5 w-3.5 text-muted-foreground" /> Ubah Alamat
                        </DropdownMenuItem>
                        {!address.isDefault && (
                          <>
                            <DropdownMenuItem onClick={() => handleSetDefault(address.id)} className="text-xs font-semibold gap-2 cursor-pointer focus:bg-muted/60 py-2">
                              <Check className="h-3.5 w-3.5 text-emerald-500" /> Jadikan Utama
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDelete(address.id)} className="text-xs font-semibold gap-2 text-destructive focus:text-destructive cursor-pointer focus:bg-destructive/5 py-2">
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
                  <div className="text-xs space-y-1.5 leading-relaxed text-muted-foreground pr-5">
                    {/* Menyertakan rincian wilayah administratif terstruktur sesuai model alamat baru */}
                    <p className="truncate text-foreground/90">
                      {address.fullAddress}, {address.subdistrict}, {address.district}, {address.city}, {address.province}, {address.postalCode}
                    </p>
                    {address.notes && (
                      <p className="text-[11px] text-amber-600 bg-amber-500/5 border border-amber-500/10 px-2.5 py-1 rounded-lg italic truncate font-mono">
                        Catatan: {address.notes}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}