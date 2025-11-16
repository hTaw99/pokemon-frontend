// Base utility types
type NamedAPIResource = {
  name: string;
  url: string;
};

type VersionGroupDetail = {
  level_learned_at: number;
  move_learn_method: NamedAPIResource;
  order: number | null;
  version_group: NamedAPIResource;
};

type Move = {
  move: NamedAPIResource;
  version_group_details: VersionGroupDetail[];
};

type Ability = {
  ability: NamedAPIResource | null;
  is_hidden: boolean;
  slot: number;
};

type PastAbility = {
  abilities: Ability[];
  generation: NamedAPIResource;
};

type GameIndex = {
  game_index: number;
  version: NamedAPIResource;
};

type Stat = {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
};

type Type = {
  slot: number;
  type: NamedAPIResource;
};

type Sprites = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other: {
    dream_world: {
      front_default: string | null;
      front_female: string | null;
    };
    home: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    showdown: {
      back_default: string | null;
      back_female: string | null;
      back_shiny: string | null;
      back_shiny_female: string | null;
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
  };
  versions: {
    "generation-i": {
      "red-blue": GenerationSprite;
      yellow: GenerationSprite;
    };
    "generation-ii": {
      crystal: GenerationSprite;
      gold: GenerationSprite;
      silver: GenerationSprite;
    };
    "generation-iii": {
      emerald: {
        front_default: string | null;
        front_shiny: string | null;
      };
      "firered-leafgreen": BasicSprite;
      "ruby-sapphire": BasicSprite;
    };
    "generation-iv": {
      "diamond-pearl": BasicSprite;
      "heartgold-soulsilver": BasicSprite;
      platinum: BasicSprite;
    };
    "generation-v": {
      "black-white": {
        animated: BasicSprite;
        back_default: string | null;
        back_female: string | null;
        back_shiny: string | null;
        back_shiny_female: string | null;
        front_default: string | null;
        front_female: string | null;
        front_shiny: string | null;
        front_shiny_female: string | null;
      };
    };
    "generation-vi": {
      "omegaruby-alphasapphire": {
        front_default: string | null;
        front_female: string | null;
        front_shiny: string | null;
        front_shiny_female: string | null;
      };
      "x-y": {
        front_default: string | null;
        front_female: string | null;
        front_shiny: string | null;
        front_shiny_female: string | null;
      };
    };
    "generation-vii": {
      icons: {
        front_default: string | null;
        front_female: string | null;
      };
      "ultra-sun-ultra-moon": {
        front_default: string | null;
        front_female: string | null;
        front_shiny: string | null;
        front_shiny_female: string | null;
      };
    };
    "generation-viii": {
      icons: {
        front_default: string | null;
        front_female: string | null;
      };
    };
  };
};

type GenerationSprite = {
  back_default: string | null;
  back_gray?: string | null;
  back_transparent?: string | null;
  back_shiny?: string | null;
  back_shiny_transparent?: string | null;
  front_default: string | null;
  front_gray?: string | null;
  front_transparent?: string | null;
  front_shiny?: string | null;
  front_shiny_transparent?: string | null;
};

type BasicSprite = {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
};

type Cries = {
  latest: string;
  legacy: string;
};

type TPokemon = NamedAPIResource;

type TPokemonDetails = {
  abilities: Ability[];
  base_experience: number;
  cries: Cries;
  forms: NamedAPIResource[];
  game_indices: GameIndex[];
  height: number;
  held_items: unknown[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: Move[];
  name: string;
  order: number;
  past_abilities: PastAbility[];
  past_types: unknown[];
  species: NamedAPIResource;
  sprites: Sprites;
  stats: Stat[];
  types: Type[];
  weight: number;
};

export type { TPokemon, TPokemonDetails };
