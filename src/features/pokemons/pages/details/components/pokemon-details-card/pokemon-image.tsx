import { ImageIcon } from "lucide-react";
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
    <div className="relative bg-gray-50 rounded-full w-full max-w-[24rem] aspect-square flex items-center justify-center mb-6 mx-auto">
      <Image
        src={imageUrl || ""}
        fallback={<ImageIcon size={150} className="text-gray-300" />}
        alt={name}
        animate
        className="w-full h-full flex items-center justify-center object-contain"
      />
    </div>
  );
}
