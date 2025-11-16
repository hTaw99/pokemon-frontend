import createCrudService from "@core/api/create-crud-services";

import type { TPokemon } from "@shared/types/pokemon";

export type TPokemonQuery = {
  limit: number;
  offset: number;
};

const pokemonApi = createCrudService<TPokemon, TPokemonQuery>({
  queryKeys: ["pokemons"],
  url: "pokemon",
});

export default pokemonApi;
