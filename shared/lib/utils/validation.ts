/**
 * Validation Utilities
 * Helper functions for data validation
 */

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhoneNumber(phone: string): boolean {
  const phoneRegex = /^(\+62|62|0)[0-9]{9,12}$/;
  return phoneRegex.test(phone.replace(/[^0-9+]/g, ''));
}

export function isValidPostalCode(code: string): boolean {
  return /^\d{5}$/.test(code.replace(/\s/g, ''));
}

export function validateAddress(data: {
  fullName?: string;
  phone?: string;
  street?: string;
  city?: string;
  postalCode?: string;
  province?: string;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.fullName?.trim()) {
    errors.fullName = 'Nama lengkap diperlukan';
  }

  if (!data.phone?.trim()) {
    errors.phone = 'Nomor telepon diperlukan';
  } else if (!isValidPhoneNumber(data.phone)) {
    errors.phone = 'Nomor telepon tidak valid';
  }

  if (!data.street?.trim()) {
    errors.street = 'Alamat jalan diperlukan';
  }

  if (!data.city?.trim()) {
    errors.city = 'Kota diperlukan';
  }

  if (!data.postalCode?.trim()) {
    errors.postalCode = 'Kode pos diperlukan';
  } else if (!isValidPostalCode(data.postalCode)) {
    errors.postalCode = 'Kode pos harus 5 digit';
  }

  if (!data.province?.trim()) {
    errors.province = 'Provinsi diperlukan';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
