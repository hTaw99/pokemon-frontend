import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";

import { ROUTES } from "@core/router/constants/routes";
import { PageContainer } from "@shared/components/page-container";
import { ErrorState } from "@shared/components/error-state";
import { Button } from "@design-system/button";

import pokemonApi from "@features/pokemons/services/pokemons-api";
import { PokemonDetailsCard } from "@features/pokemons/pages/details/components/pokemon-details-card";
import type { TPokemonDetails } from "@shared/types/pokemon";
import { useDisplayMode } from "../list/hooks/use-display-mode";
import { Spinner } from "@design-system/spinner";
import {
  StateBoundry,
  StateBoundryContent,
  StateBoundryError,
  StateBoundryLoading,
} from "@shared/components/state-boundry";

export function PokemonDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { data, isPending, error, refetch } =
    pokemonApi.useFetchOne<TPokemonDetails>({
      id,
    });
  const { isInfinite } = useDisplayMode();

  const appendPokIdToSearchParams = (): string => {
    if (isInfinite && id) {
      searchParams.set("id", id);
    }
    return searchParams.toString();
  };

  return (
    <PageContainer className="bg-blue-50">
      <Button asChild className="w-fit" variant="outline">
        <Link
          to={{
            pathname: ROUTES.pokemons,
            search: appendPokIdToSearchParams(),
          }}
        >
          <ArrowLeftIcon /> Back to List
        </Link>
      </Button>

      <StateBoundry isLoading={isPending} isError={!!error} isNotFound={!data}>
        <StateBoundryLoading className="flex items-center justify-center h-[40vh]">
          <Spinner className="size-10 text-blue-500" />
        </StateBoundryLoading>
        <StateBoundryError className="flex items-center justify-center h-[40vh]">
          <ErrorState error={error} onRetry={refetch} />
        </StateBoundryError>
        <StateBoundryContent>
          <PokemonDetailsCard pokemon={data!} />
        </StateBoundryContent>
      </StateBoundry>
    </PageContainer>
  );
}
