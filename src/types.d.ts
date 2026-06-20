export type PokemonType =
  | "Fire"
  | "Water"
  | "Grass"
  | "Electric"
  | "Psychic"
  | "Grass/Poison"
  | "Normal";

export type PokemonRarity = "Common" | "Uncommon" | "Rare" | "Legendary";

export interface Pokemon {
  id: number;
  name: string;
  type: PokemonType;
  rarity: PokemonRarity;
  deleted: boolean;
}

export interface CreatePokemonDto {
  name: string;
  type: PokemonType;
  rarity: PokemonRarity;
}

export interface UpdatePokemonDto {
  name: string;
  type: PokemonType;
  rarity: PokemonRarity;
}

export interface PatchPokemonDto {
  name?: string;
  type?: PokemonType;
  rarity?: PokemonRarity;
}

export interface ApiResponse<T> {
  message: string;
  pokemon?: T;
  pokemons?: T[];
}
