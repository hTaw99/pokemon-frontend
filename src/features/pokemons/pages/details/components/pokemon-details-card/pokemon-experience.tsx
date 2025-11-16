export function PokemonExperience({
  baseExperience,
}: {
  baseExperience: number;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Base Experience</h2>
      <p className="text-4xl font-bold text-purple-600">{baseExperience} XP</p>
    </div>
  );
}
