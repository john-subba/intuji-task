import { cn } from "@/lib/utils";

type ProductPriceProps = {
  price: number;
  discountPercentage?: number;
  className?: string;
  size?: keyof typeof sizeConfig;
};

const sizeConfig = {
  small: {
    originalPrice: "text-xs",
    discountedPrice: "text-base",
  },
  medium: {
    originalPrice: "text-sm",
    discountedPrice: "text-lg",
  },
  large: {
    originalPrice: "text-lg",
    discountedPrice: "text-4xl",
  },
};

export default function ProductPrice({
  price,
  discountPercentage,
  className,
  size = "medium",
}: ProductPriceProps) {
  return (
    <div className={cn("flex max-md:flex-sm gap-1 items-baseline", className)}>
      <span
        className={cn(
          "font-bold text-amber-600",
          sizeConfig[size].discountedPrice
        )}
      >
        $
        {!discountPercentage
          ? price
          : (price - (discountPercentage / 100) * price).toFixed(2)}
      </span>
      {discountPercentage && (
        <span
          className={cn(
            "line-through text-gray-400",
            sizeConfig[size].originalPrice
          )}
        >
          ${price}
        </span>
      )}
    </div>
  );
}
