import { RARITY_COLORS, TYPE_COLORS } from "@/consts";
import { Pokemon } from "@/types";

export const createPokemonCard = (
  pokemon: Pokemon,
  onEdit: () => void,
  onDelete: () => void,
): HTMLTableRowElement => {
  const tr = document.createElement("tr");

  const typeClass = TYPE_COLORS[pokemon.type] ?? "";
  const rarityClass = RARITY_COLORS[pokemon.rarity] ?? "";

  tr.innerHTML = `
    <td>${pokemon.id}</td>
    <td><strong>${escapeHtml(pokemon.name)}</strong></td>
    <td><span class="tag type-badge ${typeClass}">${escapeHtml(pokemon.type)}</span></td>
    <td><span class="tag rarity-badge ${rarityClass}">${escapeHtml(pokemon.rarity)}</span></td>
    <td class="actions-call">
      <button class="button is-small is-info btn-edit" title="Editar">
        <span class="icon"><i class="fas fa-edit"></i></span>
      </button>
      <button class="button is-small is-danger btn-delete" title="Eliminar">
        <span class="icon"><i class="fas fa-trash"></i></span>
      </button>
    </td>
  `;

  tr.querySelector(".btn-edit")!.addEventListener("click", onEdit);
  tr.querySelector(".btn-delete")!.addEventListener("click", onDelete);

  return tr;
};

const escapeHtml = (text: string): string => {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
};
