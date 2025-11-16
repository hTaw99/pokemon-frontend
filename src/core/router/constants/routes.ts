const ROUTES = {
  pokemons: "/pokemons",
  pokemonDetails(id: string | number = ":id") {
    return `/pokemons/${id}`;
  },
};

export { ROUTES };
