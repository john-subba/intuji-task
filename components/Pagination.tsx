import {
  Pagination as PaginationComponent,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

type PaginationProps = {
  onPreviousPage?: () => void;
  onNextPage?: () => void;
  isPrevDisabled?: boolean;
  isNextDisabled?: boolean;
};

export function Pagination({
  onPreviousPage,
  onNextPage,
  isNextDisabled,
  isPrevDisabled,
}: PaginationProps) {
  return (
    <PaginationComponent>
      <PaginationContent>
        <PaginationItem>
          <Button
            variant="outline"
            className="cursor-pointer disabled:cursor-not-allowed"
            disabled={isPrevDisabled}
            onClick={() => onPreviousPage?.()}
          >
            <ArrowLeft />
          </Button>
        </PaginationItem>
        <PaginationItem>
          <Button
            variant="outline"
            className="cursor-pointer disabled:cursor-not-allowed"
            disabled={isNextDisabled}
            onClick={() => onNextPage?.()}
          >
            <ArrowRight />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </PaginationComponent>
  );
}
