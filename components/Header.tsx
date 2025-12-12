"use client";
import { useCartCount } from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const cartCount = useCartCount();
  return (
    <div className="shadow flex items-center py-6">
      <div className="container mx-auto flex items-center justify-between">
        <div>
          <h4 className="text-2xl font-bold text-amber-600">Intuji Mart</h4>
          <p className="text-sm text-gray-500">
            Where your need gets fulfilled.
          </p>
        </div>
        <Link href="/my-cart" className="relative">
          <span className="text-xs bg-amber-600 text-white rounded-full p-1 px-1.5 font-semibold absolute -right-3.5 -top-3.5">
            {cartCount}
          </span>
          <ShoppingCart />
        </Link>
      </div>
    </div>
  );
}
