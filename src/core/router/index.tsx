import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { ROUTES } from "@core/router/constants/routes";
import { ErrorBoundary } from "@shared/components/error-boundary";

import { PokemonsListPage } from "@features/pokemons/pages/list";
import { PokemonDetailsPage } from "@features/pokemons/pages/details";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ErrorBoundary showDetails={true}>
        <PokemonsListPage />
      </ErrorBoundary>
    ),
  },
  {
    path: ROUTES.pokemons,
    element: (
      <ErrorBoundary>
        <PokemonsListPage />
      </ErrorBoundary>
    ),
  },
  {
    path: ROUTES.pokemonDetails(),
    element: (
      <ErrorBoundary>
        <PokemonDetailsPage />
      </ErrorBoundary>
    ),
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}
