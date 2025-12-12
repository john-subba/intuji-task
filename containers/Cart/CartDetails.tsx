"use client";
import Modal from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCartDetails, useCartUpdates } from "@/hooks/useCart";
import { TrashIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import ProductPrice from "../Products/ProductPrice";
import ProductTags from "../Products/ProductTags";

export default function CartDetails() {
  const [isClient, setIsClient] = useState(false);
  const cartItems = useCartDetails();
  const { onRemoveItemFromCart, onUpdateCartCount } = useCartUpdates();
  const [deleteId, setDeleteId] = useState<number | undefined>(undefined);
  const [isDeletingModalOpen, setIsDeletingModalOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalPrice = useMemo(() => {
    return (cartItems || []).reduce(
      (acc, curr) => acc + curr.priceAfterDiscount * curr.qty,
      0
    );
  }, [cartItems]);

  const handleConfirmDelete = () => {
    if (deleteId) {
      onRemoveItemFromCart(deleteId);
      onUpdateCartCount("decrease");
      setDeleteId(undefined);
      setIsDeletingModalOpen(false);
      toast.success("Item removed from cart successfully.");
    }
  };

  if (!isClient) {
    return (
      <div className="flex gap-2 text-lg justify-center items-center py-20">
        <Spinner height={20} width={20} /> Loading cart items...
      </div>
    );
  }

  return (
    <>
      {cartItems?.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-2 gap-4 p-4 border border-gray-200 rounded-md"
              >
                <div className="bg-gray-50">
                  <Image
                    alt={item.title}
                    width={450}
                    height={450}
                    src={item.image}
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{item.title}</h2>
                    {item.brand && (
                      <div className="text-sm mb-2">
                        <span className="text-gray-500">Brand</span>:{" "}
                        <span className="font-medium">{item.brand}</span>
                      </div>
                    )}
                    <ProductTags tags={item.tags || []} />
                    <div className="text-sm mt-3">
                      <span className="text-gray-500">Item Quantity:</span>:{" "}
                      <span className="font-medium">{item.qty}</span>
                    </div>
                  </div>
                  <ProductPrice
                    price={item.price}
                    discountPercentage={item.discountPercentage}
                    size="medium"
                  />

                  <div className="text-sm mt-3">
                    <span className="text-gray-700">Item Total:</span>{" "}
                    <span className="font-bold text-xl text-amber-600">
                      ${(item.qty * item.priceAfterDiscount).toFixed(2)}
                    </span>
                  </div>

                  <div>
                    <Button
                      className="flex items-center gap-2 cursor-pointer"
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setDeleteId(item.id);
                        setIsDeletingModalOpen(true);
                      }}
                    >
                      <TrashIcon />
                      Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-2">
            <div className="grid grid-cols-2 items-baseline gap-2">
              <span>Cart Total:</span>
              <span className="text-xl font-bold text-amber-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </>
      ) : (
        <div className="flex gap-2 text-lg justify-center items-center py-20">
          No items in your cart. Add some and it will appear here.
        </div>
      )}

      <Modal
        title="Remove item"
        open={isDeletingModalOpen}
        setOpen={setIsDeletingModalOpen}
        description="Are you sure you want to remove this item from your cart? You can add the item again later on."
        content={
          <>
            <div className="flex space-x-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsDeletingModalOpen(false);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleConfirmDelete}
              >
                Remove
              </Button>
            </div>
          </>
        }
      />
    </>
  );
}
