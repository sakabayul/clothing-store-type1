/**
 * Format Utilities
 * Helper functions for formatting data
 */
export function capitalizeFirst(
  value?: string
): string {

  if (!value) return "";

  // Jika ada uppercase selain karakter pertama,
  // jangan ubah
  if (value !== value.toLowerCase()) {
    return value;
  }


  return value.replace(
    /\b\w/g,
    (char) => char.toUpperCase()
  );
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(dateObj);
}

export function getYear(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.getFullYear().toString();
}

export function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getDiscountPercentage(original: number, discounted?: number): number {
  if (!discounted) return 0;
  return Math.round(((original - discounted) / original) * 100);
}
