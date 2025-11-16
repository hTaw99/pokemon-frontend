import type { TPokemonDetails } from "@shared/types/pokemon";

type PokemonAbilitiesProps = {
  abilities: TPokemonDetails["abilities"];
};

export function PokemonAbilities({ abilities }: PokemonAbilitiesProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Abilities</h2>
      <div className="space-y-3">
        {abilities.map((ability, index) => (
          <div key={index} className="text-sm">
            <span className="font-medium capitalize border rounded-full border-gray-300 px-4 py-px">
              {ability.ability?.name.replace("-", " ")}
            </span>
            {ability.is_hidden && (
              <span className="text-xs ms-2 text-gray-500">(Hidden)</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
