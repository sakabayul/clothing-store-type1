import userProfile from "@/data/userProfile.json";
import userAddress from "@/data/userAddress.json";
import userPayment from "@/data/userPayment.json";

import { UserProfile, UserAddress, UserPayment } from "@/models/user.model";


// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getUserProfile(): Promise<UserProfile> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return userProfile as UserProfile;
}

export async function findAddressByUserId(userId: string): Promise<UserAddress[]> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return (userAddress as UserAddress[]).filter((address) => address.userId === userId);
}

export async function findPaymentByUserId(userId: string): Promise<UserPayment[]> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return (userPayment as UserPayment[]).filter((address) => address.userId === userId);
}