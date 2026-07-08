import userProfile from "@/data/userProfile.json";
import userAddressData from "@/data/userAddress.json";

import { Address } from '@/models/address.model';
import { UserProfile } from "@/models/user.model";


// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getUserProfile(): Promise<UserProfile> {
  await delay(300); // Menyinkronkan response time API simulation
  
  return userProfile as UserProfile;
}

export async function findUserAddresses(): Promise<Address[]> {
  await delay(300);

  const currentUserId = userProfile.id;

  const addresses = (userAddressData as Address[])
    .filter(address => address.userId === currentUserId)
    .sort((a, b) => Number(b.isDefault) - Number(a.isDefault));

  return addresses;
}