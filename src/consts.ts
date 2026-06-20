import type { PokemonType } from "./types";

export const POKEMON_TYPES: PokemonType[] = [
  "Fire",
  "Water",
  "Grass",
  "Electric",
  "Psychic",
  "Grass/Poison",
  "Normal",
];

export const POKEMON_RARITIES: string[] = [
  "Common",
  "Uncommon",
  "Rare",
  "Legendary",
];

export const TYPE_COLORS: Record<PokemonType, string> = {
  Fire: "type-fire",
  Water: "type-water",
  Grass: "type-grass",
  Electric: "type-electric",
  Psychic: "type-psychic",
  "Grass/Poison": "type-grass-poison",
  Normal: "type-normal",
};

export const RARITY_COLORS: Record<string, string> = {
  Common: "rarity-common",
  Uncommon: "rarity-uncommon",
  Rare: "rarity-rare",
  Legendary: "rarity-legendary",
};
