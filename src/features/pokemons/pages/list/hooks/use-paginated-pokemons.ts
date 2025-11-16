import pokemonApi from "@features/pokemons/services/pokemons-api";
import { POKEMON_LIMIT } from "@features/pokemons/pages/list/constants/pokemon-limit";

interface UsePaginatedPokemonsParams {
  currentPage: number;
  enabled?: boolean;
}

const getTotalPages = (count?: number) => {
  return count ? Math.ceil(count / POKEMON_LIMIT) : undefined;
};

export const usePaginatedPokemons = ({
  currentPage,
  enabled = true,
}: UsePaginatedPokemonsParams) => {
  const offset = (currentPage - 1) * POKEMON_LIMIT;

  const query = pokemonApi.useFetch(
    { limit: POKEMON_LIMIT, offset },
    { enabled }
  );

  // Use cached data to calculate total pages and prevent pagination flickering during data fetches
  const cachedData = pokemonApi.getCachedData();
  const totalPages = getTotalPages(cachedData?.count);

  return {
    pokemons: query.data?.results ?? [],
    totalPages,
    ...query,
  };
};
