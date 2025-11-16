import { Progress } from "@design-system/progress";
import type { TPokemonDetails } from "@shared/types/pokemon";

type PokemonBaseStatsProps = {
  stats: TPokemonDetails["stats"];
};

export function PokemonBaseStats({ stats }: PokemonBaseStatsProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Base Stats</h2>
      <div className="space-y-3">
        {stats.map((stat) => (
          <div key={stat.stat.name} className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold whitespace-nowrap text-gray-700 w-24 capitalize">
                {stat.stat.name.replace("-", " ")}
              </span>
              <span className="text-sm text-end text-gray-600 w-8">
                {stat.base_stat}
              </span>
            </div>
            <Progress value={stat.base_stat} />
          </div>
        ))}
      </div>
    </div>
  );
}
