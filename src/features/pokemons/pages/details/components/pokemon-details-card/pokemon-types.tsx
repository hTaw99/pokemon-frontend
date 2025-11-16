import { Badge } from "@design-system/badge";
import type { TPokemonDetails } from "@shared/types/pokemon";

type PokemonTypesProps = {
  types: TPokemonDetails["types"];
};

export function PokemonTypes({ types }: PokemonTypesProps) {
  return (
    <div className="flex gap-2 mb-4">
      {types.map((type) => (
        <Badge key={type.slot} variant="secondary" shape="circle">
          <span className="capitalize">{type.type.name}</span>
        </Badge>
      ))}
    </div>
  );
}
