import { Order } from "@/models/order.model";
import userOrders from "@/data/userOrder.json";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function findOrdersByUserId(userId: string): Promise<Order[]> {
  await delay(300); // Menyinkronkan response time API simulation

  return (userOrders as Order[]).filter((order) => order.userId === userId);
}
