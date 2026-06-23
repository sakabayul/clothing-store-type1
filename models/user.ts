/**
 * User Model
 * Defines user-related types and interfaces
 */

export interface UserSession {
  id: string;
  name: string;
  email: string;
  wishlist: string[];
  cart: string[];
}
