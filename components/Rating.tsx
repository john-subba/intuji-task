import { StarIcon } from "lucide-react";

export default function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex">
          <StarIcon
            size={20}
            strokeWidth={0}
            fill={index + 1 <= rating ? "gold" : "#D6DBDF"}
            cursor="pointer"
            className="star"
          />
        </div>
      ))}
    </div>
  );
}
