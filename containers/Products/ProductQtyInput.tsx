import { MinusIcon, PlusIcon } from "lucide-react";

type ProductQtyInputProps = {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function ProductQtyInput({
  value,
  onIncrease,
  onDecrease,
}: ProductQtyInputProps) {
  return (
    <div className="flex items-center gap-3 w-full">
      <button
        onClick={() => onDecrease()}
        className="bg-gray-100 hover:bg-gray-200 p-1 shrink-0 cursor-pointer"
      >
        <MinusIcon size={15} />
      </button>
      <span
        className="border py-1 px-2 rounded-md
      "
      >
        {value}
      </span>
      <button
        onClick={() => onIncrease()}
        className="bg-gray-100 hover:bg-gray-200 p-1 shrink-0 cursor-pointer"
      >
        <PlusIcon size={15} />
      </button>
    </div>
  );
}
