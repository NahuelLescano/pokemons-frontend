import type {
  ApiResponse,
  CreatePokemonDto,
  PatchPokemonDto,
  Pokemon,
  UpdatePokemonDto,
} from "./types";

const API_BASE = "/api/v1/pokemons";

const request = async <T>(
  url: string,
  options: RequestInit = {},
): Promise<T> => {
  const res = await fetch(`http://localhost:4000${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }

  return data as T;
};

export const api = {
  async getAll(type?: string): Promise<Pokemon[]> {
    const url = type
      ? `${API_BASE}?type=${encodeURIComponent(type)}`
      : API_BASE;
    const res = await request<ApiResponse<Pokemon>>(url);

    return res.pokemons ?? [];
  },

  async getById(id: number): Promise<Pokemon> {
    const res = await request<ApiResponse<Pokemon>>(`${API_BASE}/${id}`);

    if (!res.pokemon) {
      throw new Error("Pokemon no encontrado");
    }

    return res.pokemon;
  },

  async create(dto: CreatePokemonDto): Promise<Pokemon> {
    const res = await request<ApiResponse<Pokemon>>(API_BASE, {
      method: "POST",
      body: JSON.stringify(dto),
    });

    if (!res.pokemon) {
      throw new Error("Error al crear Pokemon");
    }

    return res.pokemon;
  },

  async update(id: number, dto: UpdatePokemonDto): Promise<Pokemon> {
    const res = await request<ApiResponse<Pokemon>>(`${API_BASE}/${id}`, {
      method: "PUT",
      body: JSON.stringify(dto),
    });

    if (!res.pokemon) {
      throw new Error("Error al actualizar Pokemon");
    }

    return res.pokemon;
  },

  async patch(id: number, dto: PatchPokemonDto): Promise<Pokemon> {
    const res = await request<ApiResponse<Pokemon>>(`${API_BASE}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(dto),
    });

    if (!res.pokemon) {
      throw new Error("Error al actualizar Pokemon");
    }

    return res.pokemon;
  },

  async delete(id: number): Promise<void> {
    await request(`${API_BASE}/${id}`, {
      method: "DELETE",
    });
  },
};
