import voucher from "@/data/voucher.json";
import { Voucher } from "@/models/voucher.model";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getVoucher(): Promise<Voucher[]> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return voucher as Voucher[];
}