import voucher from "@/data/voucher.json";
import { PromotionVoucher } from "@/models/voucher.model";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getVoucher(): Promise<PromotionVoucher[]> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return voucher as PromotionVoucher[];
}