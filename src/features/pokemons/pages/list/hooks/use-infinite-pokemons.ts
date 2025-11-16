import pokemonApi from "@features/pokemons/services/pokemons-api";
import { POKEMON_LIMIT } from "@features/pokemons/pages/list/constants/pokemon-limit";

interface UseInfinitePokemonsParams {
  enabled?: boolean;
}

export const useInfinitePokemons = ({
  enabled = true,
}: UseInfinitePokemonsParams = {}) => {
  const infiniteQuery = pokemonApi.useFetchInfinite(
    { limit: POKEMON_LIMIT },
    { enabled }
  );

  const allPokemons =
    infiniteQuery.data?.pages.flatMap((page) => page.results) ?? [];

  const totalCount = infiniteQuery.data?.pages[0]?.count ?? 0;

  return {
    pokemons: allPokemons,
    totalCount,
    ...infiniteQuery,
  };
};
