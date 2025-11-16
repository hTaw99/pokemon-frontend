import { DaftraPagination } from "@shared/components/daftra-pagination";
import { useGetCurrentPage } from "@shared/hooks/use-get-current-page";

type PaginationControlsProps = {
  currentPage?: number;
  totalPages?: number;
  currentCount?: number;
};

export const PaginationControls = ({
  currentPage,
  totalPages,
  currentCount,
}: PaginationControlsProps) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <DaftraPagination currentPage={currentPage} totalPages={totalPages} />
      <ShowingCopy totalPages={totalPages} currentSize={currentCount} />
    </div>
  );
};

const ShowingCopy = ({
  totalPages = 0,
  currentSize,
}: {
  totalPages?: number;
  currentSize?: number;
}) => {
  const currentPage = useGetCurrentPage();

  return (
    <p className="text-center">
      Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>{" "}
      <span className="italic">
        (<span className="w-[2ch] inline-block">{currentSize}</span> Pokemons
        shown)
      </span>
    </p>
  );
};
