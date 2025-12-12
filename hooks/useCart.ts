import { cartCountAtom, CartItem, cartItemsAtom } from "@/lib/store/cartAtom";
import { useAtomValue, useSetAtom } from "jotai";

export const useCartUpdates = () => {
  const setCartCount = useSetAtom(cartCountAtom);
  const setCartItems = useSetAtom(cartItemsAtom);

  const onUpdateCartCount = (type: "decrease" | "increase") => {
    switch (type) {
      case "decrease":
        setCartCount((prev) => prev - 1);
        break;
      case "increase":
        setCartCount((prev) => prev + 1);
        break;
    }
  };

  const onAddItemsToCart = (cartItem: CartItem) => {
    setCartItems((prev) => [...prev, cartItem]);
  };

  const onRemoveItemFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((x) => x.id !== id));
  };

  return {
    onAddItemsToCart,
    onUpdateCartCount,
    onRemoveItemFromCart,
  };
};

export const useCartCount = () => {
  const cartCount = useAtomValue(cartCountAtom);
  return cartCount;
};

export const useCartDetails = () => {
  const cartItems = useAtomValue(cartItemsAtom);
  return cartItems;
};
