export type PaymentType = 'CREDIT_CARD' | 'E_WALLET' | 'BANK_TRANSFER';

export interface SavedPayment {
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