export type AddressType = 'HOME' | 'OFFICE' | 'OTHER';

export interface Address {
  id: string;
  userId: string;
  label: string;
  type: AddressType;
  receiverName: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  subdistrict: string;
  postalCode: string;
  fullAddress: string;
  notes?: string;
  isDefault: boolean;
}