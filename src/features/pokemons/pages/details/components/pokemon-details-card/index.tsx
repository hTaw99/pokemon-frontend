import { PokemonExperience } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-experience";
import { PokemonAbilities } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-abilities";
import { PokemonBaseStats } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-base-stats";
import { PokemonHeader } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-header";
import { PokemonImage } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-image";
import { PokemonPhysicalStats } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-physical-stats";
import { PokemonTypes } from "@features/pokemons/pages/details/components/pokemon-details-card/pokemon-types";

import type { TPokemonDetails } from "@shared/types/pokemon";

export function PokemonDetailsCard({ pokemon }: { pokemon: TPokemonDetails }) {
  return (
    <div className="max-w-5xl mx-auto w-full bg-white rounded-2xl overflow-hidden">
      <PokemonHeader name={pokemon.name} id={pokemon.id} />

      <div className="grid md:grid-cols-2 gap-8 p-8">
        <div className="flex flex-col items-center">
          <PokemonImage sprites={pokemon.sprites} name={pokemon.name} />

          <PokemonTypes types={pokemon.types} />

          <PokemonPhysicalStats
            height={pokemon.height}
            weight={pokemon.weight}
          />
        </div>

        <div className="space-y-8">
          <PokemonBaseStats stats={pokemon.stats} />

          <PokemonAbilities abilities={pokemon.abilities} />

          <PokemonExperience baseExperience={pokemon.base_experience} />
        </div>
      </div>
    </div>
  );
}
