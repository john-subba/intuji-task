import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import ProductPrice from "./ProductPrice";
import { Product } from "./types";
import ProductTags from "./ProductTags";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="border p-4 flex flex-col gap-4 border-gray-200 rounded-lg hover:shadow duration-200"
    >
      {product?.images?.[0] ? (
        <div className="bg-gray-50">
          <Image
            src={product.images[0]}
            alt={product.title}
            height={400}
            width={400}
          />
        </div>
      ) : undefined}
      <div className="flex flex-col gap-2">
        <h4 className="line-clamp-1 font-semibold">{product.title}</h4>
        <ProductTags tags={product.tags || []} />
        {product.brand && (
          <div className="text-sm">
            <span className="text-gray-500">Brand</span>:{" "}
            <span className="font-medium">{product.brand}</span>
          </div>
        )}
        <ProductPrice
          price={product.price}
          discountPercentage={product.discountPercentage}
        />
      </div>
    </Link>
  );
}
