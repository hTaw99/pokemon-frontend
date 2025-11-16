import { POKEMON_LIMIT } from "@features/pokemons/pages/list/constants/pokemon-limit";
import {
  StateBoundry,
  StateBoundryContent,
  StateBoundryError,
  StateBoundryLoading,
  StateBoundryNotFound,
} from "@shared/components/state-boundry";
import { PokemonCardSkeleton } from "./pokemon-card-skeleton";
import { PokemonCard } from "./pokemon-card";
import { ErrorState } from "@shared/components/error-state";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonGridProps {
  pokemons?: Pokemon[];
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
}

export const PokemonGrid = ({
  pokemons,
  isLoading,
  error,
  onRetry,
}: PokemonGridProps) => {
  return (
    <StateBoundry
      isError={!!error}
      isLoading={isLoading}
      isNotFound={!pokemons?.length}
    >
      <StateBoundryLoading className="grid grid-cols-[repeat(auto-fill,minmax(225px,1fr))] gap-4">
        {Array.from({ length: POKEMON_LIMIT }).map((_, index) => (
          <PokemonCardSkeleton key={index} />
        ))}
      </StateBoundryLoading>
      <StateBoundryError>
        <ErrorState error={error} onRetry={onRetry} />
      </StateBoundryError>
      <StateBoundryNotFound>No pokemons found</StateBoundryNotFound>
      <StateBoundryContent className="grid grid-cols-[repeat(auto-fill,minmax(225px,1fr))] gap-4">
        {pokemons?.map((pokemon) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))}
      </StateBoundryContent>
    </StateBoundry>
  );
};
