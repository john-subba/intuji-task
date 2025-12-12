import {
  Select as SelectComponent,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";

type SelectProps = {
  trigger: {
    className?: string;
    placeholder: string;
  };
  options: { label: string; value: string }[];
  onValueChange?: (value: string) => void;
  defaultValue?: string;
  isOpenDisabled?: boolean;
  value: string;
};

export function Select({
  trigger,
  options,
  onValueChange,
  defaultValue = "",
  isOpenDisabled = false,
  value,
}: SelectProps) {
  return (
    <SelectComponent
      value={value}
      onValueChange={(value) => onValueChange?.(value)}
      defaultValue={defaultValue}
      disabled={isOpenDisabled}
    >
      <SelectTrigger className={cn(trigger.className)}>
        <SelectValue placeholder={trigger.placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            className="capitalize"
            value={option.value}
            key={option.value}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectComponent>
  );
}
