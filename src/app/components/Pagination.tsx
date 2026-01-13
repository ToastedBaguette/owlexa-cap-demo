import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

interface Props {
  totalPage: number;
  currentPage: number;
  nextPage: () => void;
  previousPage: () => void;
  pageTo: (value: number) => void;
}
function PaginationComponent({
  totalPage,
  currentPage,
  nextPage,
  previousPage,
  pageTo,
}: Props) {
  return (
    <Pagination>
      <PaginationContent className="list-none">
        <PaginationItem
          className={cn(
            "cursor-pointer",
            currentPage === 1 ? "opacity-30 pointer-events-none" : "",
          )}
          onClick={previousPage}
        >
          <PaginationPrevious />
        </PaginationItem>
        {currentPage > 9 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        {[...Array(totalPage)].map((e, i) => {
          if (
            currentPage < 10
              ? i < 11
              : i > currentPage - 10 && i < currentPage + 1
          ) {
            return (
              <PaginationItem
                key={i}
                className={cn(
                  "rounded cursor-pointer",
                  i + 1 === currentPage
                    ? "bg-blue-100 pointer-events-none"
                    : "",
                )}
                onClick={() => pageTo(i + 1)}
              >
                <PaginationLink>{i + 1}</PaginationLink>
              </PaginationItem>
            );
          }
        })}

        <PaginationItem
          className={cn(
            "cursor-pointer",
            currentPage === totalPage ? "opacity-30 pointer-events-none" : "",
          )}
          onClick={nextPage}
        >
          <PaginationNext />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default PaginationComponent;
