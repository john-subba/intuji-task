import { atomWithStorage } from "jotai/utils";

export type CartItem = {
  title: string;
  brand: string;
  tags: string[];
  price: number;
  discountPercentage: number;
  qty: number;
  image: string;
  id: number;
  priceAfterDiscount: number;
};

// use localstorage atom so that it can persist between page refresh
export const cartCountAtom = atomWithStorage<number>("cartCount", 0);

export const cartItemsAtom = atomWithStorage<CartItem[]>("cartItems", []);
