import ProductDetail from "@/containers/Products/ProductDetail";
import { getSingleProduct } from "@/services/products";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

async function getProductDetail(id: string) {
  return await getSingleProduct({ id });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductDetail(id);

  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/products"
        className="flex items-center gap-1 hover:text-amber-700 duration-100"
      >
        <ArrowLeft size={15} />
        Go Back
      </Link>
      <ProductDetail product={product} />
    </div>
  );
}
