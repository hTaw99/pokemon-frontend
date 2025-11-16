import { ROUTES } from "@core/router/constants/routes";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@design-system/card";
import { cn } from "@design-system/helpers/cn";
import { Image } from "@design-system/image";
import type { TPokemon } from "@shared/types/pokemon";
import { ImageIcon } from "lucide-react";
import { useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";

const getPokemonId = (pokemon: TPokemon) => {
  return pokemon.url.split("/").filter(Boolean).pop();
};

const getPokemonImageUrl = (pokemon: TPokemon) => {
  const id = getPokemonId(pokemon);
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

const getFormattedPokemonId = (pokemon: TPokemon) => {
  const id = getPokemonId(pokemon);
  return `#${id?.padStart(3, "0")}`;
};

export function PokemonCard({ pokemon }: { pokemon: TPokemon }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const pokId = getPokemonId(pokemon);
  const pokImage = getPokemonImageUrl(pokemon);
  const pokFormattedId = getFormattedPokemonId(pokemon);

  const previousId = searchParams.get("id");

  const scrollToCard = useCallback(
    (node: HTMLAnchorElement) => {
      if (!node || previousId !== pokId) return;

      requestAnimationFrame(() => {
        const cardBoundry = node.getBoundingClientRect();
        const offset = window.scrollY + cardBoundry.top - 500;

        const scrollPromise = new Promise<void>((resolve) => {
          let scrollTimeout: ReturnType<typeof setTimeout>;

          const handleScrollEnd = () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
              window.removeEventListener("scroll", handleScrollEnd);
              resolve();
            }, 150);
          };

          window.addEventListener("scroll", handleScrollEnd);
          window.scrollTo({ top: offset, behavior: "smooth" });
        });

        scrollPromise.then(() => {
          setSearchParams((prev) => {
            prev.delete("id");
            return prev;
          });
        });
      });
    },
    [previousId, pokId, setSearchParams]
  );

  const highlightedStyle =
    "border-2 border-blue-300 duration-500 ring-5 ring-blue-100";

  return (
    <Link
      to={{
        pathname: ROUTES.pokemonDetails(pokId),
        search: searchParams.toString(),
      }}
      ref={scrollToCard}
    >
      <Card
        className={cn(
          "hover:border-blue-400 transition-colors",
          previousId === pokId && highlightedStyle
        )}
      >
        <div className="p-4 aspect-square bg-gray-100 rounded-md">
          <Image
            src={pokImage}
            alt={pokemon.name}
            animate
            fallback={
              <div className="flex h-full items-center justify-center">
                <ImageIcon className="w-full max-w-10 h-auto text-gray-300" />
              </div>
            }
            className="w-full h-full object-contain"
          />
        </div>
        <CardHeader className="text-center">
          <CardTitle>{pokemon.name}</CardTitle>
          <CardDescription>{pokFormattedId}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
