import { POKEMON_TYPES } from "@/consts";
import type { Pokemon } from "@/types";
import { createPokemonCard } from "./PokemonCard";

export interface ListCallbacks {
  onEdit: (pokemon: Pokemon) => void;
  onDelete: (pokemon: Pokemon) => void;
  onFilterChange: (type: string) => void;
}

export class PokemonList {
  private tbody: HTMLTableSectionElement;
  private filterSelect: HTMLSelectElement;
  private emptyState: HTMLElement;
  private table: HTMLTableElement;
  private callbacks: ListCallbacks;

  constructor(callbacks: ListCallbacks) {
    this.callbacks = callbacks;
    this.tbody = document.getElementById(
      "pokemon-tbody",
    ) as HTMLTableSectionElement;
    this.filterSelect = document.getElementById(
      "filter-type",
    ) as HTMLSelectElement;
    this.emptyState = document.getElementById("empty-state")!;
    this.table = document.getElementById("pokemon-table") as HTMLTableElement;

    this.populateFilter();
    this.bindEvents();
  }

  private populateFilter() {
    POKEMON_TYPES.forEach((type) => {
      const opt = document.createElement("option");
      opt.value = type;
      opt.textContent = type;
      this.filterSelect.appendChild(opt);
    });
  }

  private bindEvents() {
    this.filterSelect.addEventListener("change", () => {
      this.callbacks.onFilterChange(this.filterSelect.value);
    });
  }

  render(pokemons: Pokemon[]): void {
    this.tbody.innerHTML = "";

    if (pokemons.length === 0) {
      this.table.style.display = "none";
      this.emptyState.style.display = "block";
      return;
    }

    this.table.style.display = "table";
    this.emptyState.style.display = "none";

    pokemons.forEach((pokemon) => {
      const row = createPokemonCard(
        pokemon,
        () => this.callbacks.onEdit(pokemon),
        () => this.callbacks.onDelete(pokemon),
      );
      this.tbody.appendChild(row);
    });
  }

  showLoading(): void {
    this.tbody.innerHTML = `
      <tr>
        <td colspan="5" class="has-text-centered py-6">
          <div class="loader"></div>
          <p class="mt-2">Cargando...</p>
        </td>
      </tr>
    `;

    this.table.style.display = "table";
    this.emptyState.style.display = "none";
  }

  showError(message: string): void {
    this.tbody.innerHTML = `
     <tr>
        <td colspan="5" class="has-text-centered py-6 has-text-danger">
          <p class="mt-2">${message}</p>
        </td>
      </tr>

    `;

    this.table.style.display = "table";
    this.emptyState.style.display = "none";
  }
}
