export interface UserPersonalProfile {
  firstName: string;
  lastName: string;

  fullName: string;

  gender: "male" | "female" | "other";

  birthday: Date | null;

  avatar: string | null;

  bio: string | null;
}

export interface UserMembership {
  level: "bronze" | "silver" | "gold" | "platinum";

  points: number;

  totalSpent: number;

  joinedAt: Date;
}

export interface UserSecurity {
  emailVerified: boolean;

  phoneVerified: boolean;

  twoFactorEnabled: boolean;

  lastLogin: Date | null;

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
  createdAt: Date;

  updatedAt: Date;

  deletedAt: Date | null;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  phone: string | null;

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

export interface UserAddress {
  id: string;

  userId: string;

  label: string;

  receiverName: string;

  phone: string;

  province: string;

  city: string;

  district: string;

  subDistrict: string;

  postalCode: string;

  address: string;

  notes: string | null;

  latitude: number | null;

  longitude: number | null;

  isDefault: boolean;

  createdAt: Date;

  updatedAt: Date;
}