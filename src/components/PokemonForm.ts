import { POKEMON_RARITIES, POKEMON_TYPES } from "@/consts";
import type {
  CreatePokemonDto,
  PatchPokemonDto,
  Pokemon,
  PokemonRarity,
  PokemonType,
  UpdatePokemonDto,
} from "@/types";

type SubmitDto = CreatePokemonDto | UpdatePokemonDto | PatchPokemonDto;
type FormMode = "create" | "edit";

export interface FormCallbacks {
  onSubmit: (dto: SubmitDto) => Promise<void>;
  onClose: () => void;
}

export class PokemonForm {
  private modal: HTMLElement;
  private form: HTMLFormElement;
  private titleEl: HTMLElement;
  private idInput: HTMLInputElement;
  private nameInput: HTMLInputElement;
  private typeSelect: HTMLSelectElement;
  private raritySelect: HTMLSelectElement;
  private saveBtn: HTMLButtonElement;
  private cancelBtn: HTMLButtonElement;
  private closeBtn: HTMLElement;
  private errorNameEl: HTMLElement;
  private callbacks: FormCallbacks;
  private mode: FormMode = "create";
  private editId: number | null = null;

  constructor(callbacks: FormCallbacks) {
    this.callbacks = callbacks;

    this.modal = document.getElementById("modal-form")!;
    this.form = document.getElementById("pokemon-form") as HTMLFormElement;
    this.titleEl = document.getElementById("form-title")!;
    this.idInput = document.getElementById("pokemon-id") as HTMLInputElement;
    this.nameInput = document.getElementById("input-name") as HTMLInputElement;
    this.typeSelect = document.getElementById(
      "input-type",
    ) as HTMLSelectElement;
    this.raritySelect = document.getElementById(
      "input-rarity",
    ) as HTMLSelectElement;
    this.saveBtn = document.getElementById("btn-save") as HTMLButtonElement;
    this.cancelBtn = document.getElementById("btn-cancel") as HTMLButtonElement;
    this.closeBtn = document.getElementById("modal-close")!;
    this.errorNameEl = document.getElementById("error-name")!;

    this.populateSelects();
    this.bindEvents();
  }

  openCreate(): void {
    this.mode = "create";
    this.editId = null;
    this.titleEl.textContent = "Nuevo Pokemon";
    this.saveBtn.querySelector("span")!.textContent = "Crear";
    this.form.reset();
    this.idInput.value = "";
    this.clearErrors();
    this.show();
    this.nameInput.focus();
  }

  openEdit(pokemon: Pokemon): void {
    this.mode = "edit";
    this.editId = pokemon.id;
    this.titleEl.textContent = "Editar Pokemon";
    this.saveBtn.querySelector("span")!.textContent = "Guardar";
    this.idInput.value = pokemon.id.toString();
    this.nameInput.value = pokemon.name;
    this.typeSelect.value = pokemon.type;
    this.raritySelect.value = pokemon.rarity;
    this.clearErrors();
    this.show();
    this.nameInput.focus();
  }

  close(): void {
    this.modal.classList.remove("is-active");
    this.callbacks.onClose();
  }

  private show(): void {
    this.modal.classList.add("is-active");
  }

  private populateSelects(): void {
    POKEMON_TYPES.forEach((type) => {
      const opt = document.createElement("option");
      opt.value = type;
      opt.textContent = type;
      this.typeSelect.appendChild(opt);
    });

    POKEMON_RARITIES.forEach((type) => {
      const opt = document.createElement("option");
      opt.value = type;
      opt.textContent = type;
      this.raritySelect.appendChild(opt);
    });
  }

  private bindEvents(): void {
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    this.cancelBtn.addEventListener("click", () => this.close());
    this.closeBtn.addEventListener("click", () => this.close());
    this.modal
      .querySelector(".modal-background")!
      .addEventListener("click", () => this.close());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modal.classList.contains("is-active")) {
        this.close();
      }
    });
  }

  private clearErrors(): void {
    this.errorNameEl.textContent = "";
    this.errorNameEl.style.display = "none";
    this.nameInput.classList.remove("is-danger");
  }

  private showError(field: "name", message: string): void {
    if (field === "name") {
      this.errorNameEl.textContent = message;
      this.errorNameEl.style.display = "block";
      this.nameInput.classList.add("is-danger");
    }
  }

  private async handleSubmit(e: Event): Promise<void> {
    e.preventDefault();

    const name = this.nameInput.value.trim();
    const type = this.typeSelect.value as PokemonType;
    const rarity = this.raritySelect.value as PokemonRarity;

    if (!name) {
      this.showError("name", "El nombre es obligatorio");
      return;
    }

    if (!type) {
      this.showError("name", "Selecciona un tipo");
      return;
    }

    if (!rarity) {
      this.showError("name", "Selecciona una rareza");
      return;
    }

    this.setLoading(true);
    try {
      let dto: SubmitDto;
      dto = { name, type, rarity };
      await this.callbacks.onSubmit(dto);
      this.close();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      this.showError("name", msg);
    } finally {
      this.setLoading(false);
    }
  }

  private setLoading(isLoading: boolean): void {
    this.saveBtn.classList.toggle("is-loading", isLoading);
    this.saveBtn.disabled = isLoading;
    this.cancelBtn.disabled = isLoading;
  }
}
