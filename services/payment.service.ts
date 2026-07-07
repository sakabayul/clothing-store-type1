import userPayment from "@/data/userPayment.json";
import userProfile from "@/data/userProfile.json";

import { SavedPayment } from "@/models/payment.model";


// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findUserPayment(): Promise<SavedPayment[]> {
  await delay(300); // Menyinkronkan response time API simulation

  const currentUserId = userProfile.id;
  
  return (userPayment as SavedPayment[]).filter((address) => address.userId === currentUserId);
}