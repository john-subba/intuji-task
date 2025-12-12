"use client";
import React, { useState } from "react";
import { Product } from "./types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Carousel from "@/components/Carousel";
import Rating from "@/components/Rating";
import { Button } from "@/components/ui/button";
import { CarouselItem } from "@/components/ui/carousel";
import ProductPrice from "@/containers/Products/ProductPrice";
import ProductTags from "@/containers/Products/ProductTags";
import { toast } from "sonner";
import ProductQtyInput from "./ProductQtyInput";
import { useCartUpdates } from "@/hooks/useCart";
import { delay } from "@/lib/delay";

export default function ProductDetail({ product }: { product: Product }) {
  const [addQty, setAddQty] = useState(product.minimumOrderQuantity);
  const { onUpdateCartCount, onAddItemsToCart } = useCartUpdates();
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  const handleOnAddToCart = async () => {
    setIsAddingToCart(true);
    await delay(1500);
    setIsAddingToCart(false);

    const priceAfterDiscount = !product.discountPercentage
      ? product.price
      : product.price - (product.discountPercentage / 100) * product.price;

    onUpdateCartCount("increase");
    onAddItemsToCart({
      brand: product.brand,
      discountPercentage: product.discountPercentage,
      price: product.price,
      qty: addQty,
      tags: product.tags,
      title: product.title,
      image: product.images?.[0],
      id: product.id,
      priceAfterDiscount,
    });

    toast.success("Item successfully added to cart.");
  };

  const handleOnAddRemoveQty = (type: "add" | "remove", value: number) => {
    switch (type) {
      case "remove":
        if (value < product.minimumOrderQuantity) {
          toast.warning(`Cannot order below ${product.minimumOrderQuantity}`);
          return;
        }
        setAddQty(value);
        break;
      case "add":
        setAddQty(value);
        break;
    }
  };

  return (
    <div className="grid grid-cols-5 gap-10">
      <div className="col-span-3 border border-gray-200 rounded-md">
        {product?.images && product.images.length > 0 ? (
          <>
            <Carousel showNavigationBtn={product.images.length > 1}>
              {product.images.map((image, idx) => (
                <CarouselItem key={idx + "_product_images"}>
                  <div className="bg-gray-50 m-4 rounded-md">
                    <Image
                      src={image}
                      alt={product.title}
                      width={500}
                      height={500}
                      className="mx-auto"
                    />
                  </div>
                </CarouselItem>
              ))}
            </Carousel>
          </>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 col-span-2">
        <h2 className="text-2xl font-bold">{product.title}</h2>
        <p className="text-sm text-gray-700">{product.description}</p>
        <div className="flex flex-col gap-4">
          <div className="text-sm">
            <span className="text-gray-500">Brand</span>:{" "}
            <span className="font-medium">{product.brand}</span>
          </div>
          <ProductTags tags={product.tags || []} />
          <Rating rating={product.rating} />
          <ProductQtyInput
            value={addQty}
            onDecrease={() => handleOnAddRemoveQty("remove", addQty - 1)}
            onIncrease={() => handleOnAddRemoveQty("remove", addQty + 1)}
          />
          <ProductPrice
            price={product.price}
            discountPercentage={product.discountPercentage}
            size="large"
          />
          <div className="flex flex-col gap-1">
            <div className="w-full md:w-1/2">
              <Button
                isLoading={isAddingToCart}
                size="lg"
                onClick={handleOnAddToCart}
                className="w-full"
              >
                <ShoppingCart />
                Add to cart
              </Button>
            </div>
            <small className="text-gray-500">
              Return policy: {product.returnPolicy}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
