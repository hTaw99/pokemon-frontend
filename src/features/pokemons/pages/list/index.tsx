import { PageContainer } from "@shared/components/page-container";
import { useGetCurrentPage } from "@shared/hooks/use-get-current-page";
import { useDisplayMode } from "./hooks/use-display-mode";
import { usePaginatedPokemons } from "./hooks/use-paginated-pokemons";
import { useInfinitePokemons } from "./hooks/use-infinite-pokemons";
import { ModeSwitcher } from "./components/mode-switcher";
import { PokemonGrid } from "./components/pokemon-grid";
import { PaginationControls } from "./components/pagination-controls";
import { InfiniteScrollControls } from "./components/infinite-scroll-controls";

export function PokemonsListPage() {
  const currentPage = useGetCurrentPage();
  const { isPagination, isInfinite } = useDisplayMode();

  const paginatedData = usePaginatedPokemons({
    currentPage,
    enabled: isPagination,
  });

  const infiniteData = useInfinitePokemons({
    enabled: isInfinite,
  });

  const pokemons = isPagination
    ? paginatedData.pokemons
    : infiniteData.pokemons;
  const isLoading = isPagination
    ? paginatedData.isLoading
    : infiniteData.isLoading;
  const error = isPagination ? paginatedData.error : infiniteData.error;

  const handleRetry = () => {
    if (isPagination) {
      paginatedData.refetch();
    } else {
      infiniteData.refetch();
    }
  };

  return (
    <PageContainer className="bg-blue-50">
      <PokemonsPageHeader />

      <ModeSwitcher />

      <PokemonGrid
        pokemons={pokemons}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
      />

      {isInfinite && (
        <InfiniteScrollControls
          hasNextPage={infiniteData.hasNextPage}
          isFetchingNextPage={infiniteData.isFetchingNextPage}
          currentCount={infiniteData.pokemons.length}
          totalCount={infiniteData.totalCount}
          onLoadMore={infiniteData.fetchNextPage}
        />
      )}

      {isPagination && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={paginatedData.totalPages}
          currentCount={paginatedData.pokemons.length}
        />
      )}
    </PageContainer>
  );
}

const PokemonsPageHeader = () => {
  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-2xl font-bold text-center">Pokemons</h1>
      <p className="text-gray-500 text-center">
        Discover and explore Pokemons with page controls
      </p>
    </div>
  );
};
