import { RulerIcon, WeightIcon } from "lucide-react";

type PokemonPhysicalStatsProps = {
  height: number;
  weight: number;
};

export function PokemonPhysicalStats({
  height,
  weight,
}: PokemonPhysicalStatsProps) {
  const heightInMeters = (height / 10).toFixed(1);
  const weightInKg = (weight / 10).toFixed(1);

  return (
    <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
      <div className="text-center py-2 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-center gap-2 text-gray-500 mb-2">
          <RulerIcon />
          <span className="text-sm">Height</span>
        </div>
        <p className="text-xl font-bold">{heightInMeters} m</p>
      </div>

      <div className="text-center py-2 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-center gap-2 text-gray-500 mb-2">
          <WeightIcon />
          <span className="text-sm">Weight</span>
        </div>
        <p className="text-xl font-bold">{weightInKg} kg</p>
      </div>
    </div>
  );
}
