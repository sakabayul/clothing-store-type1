import { StoreProfile } from "@/models/store";
import { findStoreProfile } from "@/repositories/store.repository";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getStoreProfile(): Promise<StoreProfile> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return await findStoreProfile();
}