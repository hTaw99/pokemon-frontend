import { Card, CardHeader } from "@design-system/card";
import { Skeleton } from "@design-system/skeleton";

export function PokemonCardSkeleton() {
  return (
    <Card>
      <Skeleton className="p-4 aspect-square bg-gray-100 rounded-md" />
      <CardHeader className="text-center flex flex-col items-center">
        <Skeleton className="w-1/2 h-4 mb-1 bg-gray-100 rounded-md" />
        <Skeleton className="w-1/3 h-4 bg-gray-100 rounded-md" />
      </CardHeader>
    </Card>
  );
}
