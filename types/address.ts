export type AddressType = 'HOME' | 'OFFICE' | 'OTHER';

export interface Address {
  id: string;
  label: string; // Contoh: "Rumah Utama", "Kantor Sudirman"
  receiverName: string;
  phone: string;
  provinceId: string; // Disiapkan untuk integrasi RajaOngkir / Kurir API
  cityId: string;
  districtId: string;
  subdistrictId: string;
  postalCode: string;
  fullAddress: string;
  notes?: string; // Patokan kurir, misal: "Pagar warna hitam sebelah warung"
  isDefault: boolean;
  type: AddressType;
}