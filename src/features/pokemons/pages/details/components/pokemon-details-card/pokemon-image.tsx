import { Image } from "@design-system/image";
import type { TPokemonDetails } from "@shared/types/pokemon";

type PokemonImageProps = {
  sprites: TPokemonDetails["sprites"];
  name: string;
};

export function PokemonImage({ sprites, name }: PokemonImageProps) {
  const imageUrl =
    sprites.other["official-artwork"].front_default || sprites.front_default;

  return (
    <div className="relative bg-gray-50 rounded-full  max-h-98 max-w-max-h-98 aspect-square flex items-center justify-center mb-6">
      <Image
        src={imageUrl || ""}
        alt={name}
        animate
        className="size-full object-contain"
      />
    </div>
  );
}
