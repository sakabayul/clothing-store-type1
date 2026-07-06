export interface UserPersonalProfile {
  firstName: string;
  lastName: string;
  fullName: string;
  genderPreference: "men" | "women" | "other";
  sizePreference: "s" | "m" | "l" | "xl" | "xxl";
  birthday: string | null;
  avatar: string | null;
  bio: string | null;
}

export interface UserMembership {
  level: "bronze" | "silver" | "gold" | "platinum";
  points: number;
  totalSpent: number;
  joinedAt: string;
}

export interface UserSecurity {
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
  lastLogin: string | null;
  loginProvider: "email" | "google" | "facebook" | "apple";
}

export interface UserPreferences {
  language: "id" | "en";
  currency: "IDR" | "USD";
  newsletter: boolean;
  marketingEmail: boolean;
  darkMode: boolean;
}

export interface UserStatistics {
  totalOrders: number;
  completedOrders: number;
  canceledOrders: number;
  wishlistCount: number;
  reviewCount: number;
}

export interface UserMetadata {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  phone: string;

  status: string;
  role: string;

  profile: UserPersonalProfile;
  membership: UserMembership;
  security: UserSecurity;
  preferences: UserPreferences;
  statistics: UserStatistics;
  metadata: UserMetadata;
}

export interface Wishlist {
  id: string;
  userId: string;
  productId: string;
  createdAt: Date;
}

export interface CartItem {
  id: string;
  userId: string;
  productVariantId: string;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSession {
  id: string;
  userId: string;
  device: string;
  browser: string;
  os: string;
  ipAddress: string;
  lastActivity: Date;
  refreshToken: string;
}

export interface NotificationPreference {
  email: boolean;
  push: boolean;
  sms: boolean;
  whatsapp: boolean;
}

export type AddressType = 'HOME' | 'OFFICE' | 'OTHER';
export interface UserAddress {
  id: string;
  userId: string;
  label: string;
  receiverName: string;
  phone: string;
  provinceId: string;
  cityId: string;
  districtId: string;
  subdistrictId: string;
  postalCode: string;
  fullAddress: string;
  notes?: string;
  isDefault: boolean;
  type: AddressType;
}

export type PaymentType = 'CREDIT_CARD' | 'E_WALLET' | 'BANK_TRANSFER';
export interface UserPayment {
  id: string;
  userId: string;
  type: PaymentType;
  providerName: string; // Contoh: "Visa", "Mastercard", "Gopay", "BCA"
  accountNumberMasked: string; // Contoh: "•••• •••• •••• 4321" atau "0812••••34"
  accountHolderName: string;
  expiryDate?: string; // Hanya untuk CREDIT_CARD (Format: MM/YY)
  isDefault: boolean;
  metadata?: {
    cardBrand?: 'visa' | 'mastercard' | 'jcb';
    walletIconColor?: string;
  };
}