import { UserAddress } from '@/models/user.model';
import userAddressData from "@/data/userAddress.json";

// Fungsi simulasi waktu tunggu / delay jaringan
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findAddressByUserId(userID = 'usr_01JAB9TW23R8F6'): Promise<UserAddress[]> {
  await delay(300); // Menyinkronkan response time API simulation

  // 1. Pastikan data JSON dibaca sebagai array dari tipe UserAddress
  const allAddresses = (userAddressData as unknown as UserAddress[]) || [];

  // 2. Filter alamat yang memiliki userId yang cocok
  const filteredAddresses = allAddresses.filter((address) => address.userId === userID);

  // 3. Urutkan: Alamat dengan isDefault === true ditaruh di paling atas (indeks 0)
  const sortedAddresses = filteredAddresses.sort((a, b) => {
    if (a.isDefault && !b.isDefault) return -1;
    if (!a.isDefault && b.isDefault) return 1;
    return 0;
  });

  return sortedAddresses;
}