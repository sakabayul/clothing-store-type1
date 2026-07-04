import { StoreProfile } from "@/models/store";
import storeProfile from "@/data/storeProfile.json";

export async function findStoreProfile(): Promise<StoreProfile> {
  return storeProfile as StoreProfile;

  // Penggunaan kode dibawah ini ketika sudah production ready.
  // const res = await fetch(`${API_URL}/store-profile`, {
  //   next: {
  //     revalidate: 600,
  //     tags: [`store-profile`],
  //   },
  // });

  // if (!res.ok) {
  //   throw new Error("Failed to fetch Store Profile");
  // }

  // return res.json();
}