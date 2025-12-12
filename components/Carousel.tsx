import { ReactNode } from "react";
import {
  Carousel as CarouselComponent,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

type CarouselProps = {
  children: ReactNode;
  showNavigationBtn?: boolean;
};

export default function Carousel({
  children,
  showNavigationBtn,
}: CarouselProps) {
  return (
    <CarouselComponent>
      <CarouselContent>{children}</CarouselContent>
      {showNavigationBtn && (
        <>
          <CarouselPrevious className="left-14" />
          <CarouselNext className="right-14" />
        </>
      )}
    </CarouselComponent>
  );
}
