import userOrders from "@/data/userOrder.json";
import userProfile from "@/data/userProfile.json";

import { Order } from "@/models/order.model";


// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findUserOrders(): Promise<Order[]> {
  await delay(300); // Menyinkronkan response time API simulation

  const currentUserId = userProfile.id;

  return (userOrders as Order[]).filter((order) => order.userId === currentUserId);
}
