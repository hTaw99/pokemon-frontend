type PokemonHeaderProps = {
  name: string;
  id: number;
};

export function PokemonHeader({ name, id }: PokemonHeaderProps) {
  const formattedId = `#${String(id).padStart(3, "0")}`;

  return (
    <div className="bg-linear-to-r flex flex-col from-purple-500 to-pink-500 px-8 py-6 text-white">
      <h1 className="text-4xl text-center font-bold capitalize">{name}</h1>
      <p className="text-center text-purple-100 text-lg mt-2">{formattedId}</p>
    </div>
  );
}
