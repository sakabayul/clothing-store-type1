// Di ambil di luar feature
import userAddressData from "@/data/userAddress.json";
import userProfile from "@/data/userProfile.json";
import { UserAddress } from "@/models/user.model";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findUserAddresses(): Promise<UserAddress[]> {
  await delay(300);

  const currentUserId = userProfile.id;

  const addresses = (userAddressData as UserAddress[])
    .filter(address => address.userId === currentUserId)
    .sort((a, b) => Number(b.isDefault) - Number(a.isDefault));

  return addresses;
}