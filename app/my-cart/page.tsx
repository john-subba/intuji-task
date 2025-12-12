import CartDetails from "@/containers/Cart/CartDetails";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CartDetailsPage() {
  return (
    <>
      <Link
        href="/products"
        className="flex items-center gap-1 hover:text-amber-700 duration-100 mb-2"
      >
        <ArrowLeft size={15} />
        Go back to products list
      </Link>
      <CartDetails />;
    </>
  );
}
