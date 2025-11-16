import { Button } from "@design-system/button";
import { Spinner } from "@design-system/spinner";
import {
  StateBoundry,
  StateBoundryContent,
  StateBoundryLoading,
} from "@shared/components/state-boundry";

type InfiniteScrollControlsProps = {
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  currentCount: number;
  totalCount: number;
  onLoadMore: () => void;
};

export const InfiniteScrollControls = ({
  hasNextPage,
  isFetchingNextPage,
  currentCount,
  totalCount,
  onLoadMore,
}: InfiniteScrollControlsProps) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <StateBoundry isNotFound={!hasNextPage} isLoading={isFetchingNextPage}>
        <StateBoundryLoading className="h-[36px]">
          <LoadingMorePokemonsCopy />
        </StateBoundryLoading>
        <StateBoundryContent className="h-[36px]">
          <Button onClick={onLoadMore}>Load more</Button>
        </StateBoundryContent>
      </StateBoundry>
      <ShowingCopy currentCount={currentCount} totalCount={totalCount} />
    </div>
  );
};

const LoadingMorePokemonsCopy = () => {
  return (
    <p className="flex items-center font-medium gap-2 justify-center">
      <Spinner className="size-6 text-blue-500" /> Loading more pokemons...
    </p>
  );
};

const ShowingCopy = ({
  currentCount,
  totalCount,
}: {
  currentCount: number;
  totalCount: number;
}) => {
  return (
    <p className="text-center">
      Showing <strong>{currentCount}</strong> pokemons from{" "}
      <strong>{totalCount}</strong>
    </p>
  );
};
