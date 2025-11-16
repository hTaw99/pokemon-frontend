import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@design-system/pagination";
import { buildPageParam } from "@shared/helpers/build-page-param";
import { useCallback } from "react";

export function DaftraPagination({
  currentPage = 1,
  totalPages = 1,
  totalPagesToDisplay = 5,
}: {
  currentPage?: number;
  totalPages?: number;
  totalPagesToDisplay?: number;
}) {
  const showLeftEllipsis = currentPage - 1 > totalPagesToDisplay / 2;
  const showRightEllipsis =
    totalPages - currentPage + 1 > totalPagesToDisplay / 2;

  const getPages = useCallback(() => {
    if (totalPages <= totalPagesToDisplay) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      const half = Math.floor(totalPagesToDisplay / 2);

      let start = currentPage - half;
      let end = currentPage + half;

      if (start < 1) {
        start = 1;
        end = totalPagesToDisplay;
      }

      if (end > totalPages) {
        start = totalPages - totalPagesToDisplay + 1;
        end = totalPages;
      }

      if (showLeftEllipsis) {
        start++;
      }

      if (showRightEllipsis) {
        end--;
      }

      return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    }
  }, [
    currentPage,
    showLeftEllipsis,
    showRightEllipsis,
    totalPages,
    totalPagesToDisplay,
  ]);

  const renderPaginationItems = () => {
    const pages = getPages();

    return pages.map((pg) => (
      <PaginationItem key={pg}>
        <PaginationLink
          to={{ search: buildPageParam(pg) }}
          isActive={pg === currentPage}
        >
          {pg}
        </PaginationLink>
      </PaginationItem>
    ));
  };

  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;
  const hasPrev = prevPage >= 1;
  const hasNext = nextPage <= totalPages;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            to={{ search: buildPageParam(prevPage) }}
            aria-disabled={!hasPrev}
            disabled={!hasPrev}
          />
        </PaginationItem>

        {/* First Page */}
        {showLeftEllipsis && (
          <PaginationItem>
            <PaginationLink
              to={{ search: buildPageParam(1) }}
              isActive={1 === currentPage}
            >
              1
            </PaginationLink>
          </PaginationItem>
        )}

        {showLeftEllipsis && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        {renderPaginationItems()}

        {showRightEllipsis && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        {/* Last Page */}
        {showRightEllipsis && (
          <PaginationItem>
            <PaginationLink
              to={{ search: buildPageParam(totalPages) }}
              isActive={totalPages === currentPage}
            >
              {totalPages}
            </PaginationLink>
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext
            to={{ search: buildPageParam(nextPage) }}
            aria-disabled={!hasNext}
            disabled={!hasNext}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
