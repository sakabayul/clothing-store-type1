export interface Media {
  url: string;
  alt: string;
}


export interface StoreContact {
  email: string;

  phone: string;

  whatsapp: string;

  website: string;

  customerServiceHours: string;
}


export interface StoreAddress {
  province: string;

  city: string;

  district: string;

  subDistrict: string;

  postalCode: string;

  address: string;

  latitude: number | null;

  longitude: number | null;
}


export interface BusinessInformation {
  ownerName: string;

  companyName: string | null;

  taxId: string | null;

  businessLicense: string | null;

  establishedYear: number | null;
}


export interface SocialMedia {
  instagram: string | null;

  facebook: string | null;

  tiktok: string | null;

  youtube: string | null;

  twitter: string | null;
}


export interface StoreSEO {
  metaTitle: string;

  metaDescription: string;

  keywords: string[];

  ogImage: string;
}


export interface StoreSettings {
  currency: 'IDR';

  timezone: 'Asia/Jakarta';

  language: 'id';

  maintenanceMode: boolean;

  allowGuestCheckout: boolean;

  allowWishlist: boolean;

  allowReview: boolean;

  showOutOfStock: boolean;

  minimumOrderAmount: number;

  freeShippingMinimum: number;
}


export interface Metadata {
  createdAt: string;

  updatedAt: string;

  deletedAt: string | null;
}


export interface StoreProfile {
  id: string;
  name: string;
  slug: string;
  description: string | null;

  logo: Media;
  favicon: Media;
  coverImage: Media | null;

  contact: StoreContact;

  address: StoreAddress;

  business: BusinessInformation;

  socialMedia: SocialMedia;

  seo: StoreSEO;

  settings: StoreSettings;

  metadata: Metadata;
}
