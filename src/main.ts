import { PokemonForm } from "./components/PokemonForm";
import { PokemonList } from "./components/PokemonList";
import { api } from "./api";
import {
  CreatePokemonDto,
  PatchPokemonDto,
  Pokemon,
  UpdatePokemonDto,
} from "./types";

class App {
  private list: PokemonList;
  private form: PokemonForm;
  private deleteModal: HTMLElement;
  private deleteConfirmBtn: HTMLButtonElement;
  private deleteCancelBtn: HTMLButtonElement;
  private deleteCloseBtn: HTMLElement;
  private deleteBg: HTMLElement;
  private pendingDeleteId: number | null = null;
  private currentFilter = "";
  private isEditing = false;
  private editingId: number | null = null;

  constructor() {
    this.list = new PokemonList({
      onEdit: (p) => this.handleEdit(p),
      onDelete: (p) => this.handleDelete(p),
      onFilterChange: (type) => this.handleFilterChange(type),
    });

    this.form = new PokemonForm({
      onSubmit: (dto) => this.handleFormSubmit(dto),
      onClose: () => this.onFormClose(),
    });

    this.deleteModal = document.getElementById("modal-delete")!;
    this.deleteConfirmBtn = document.getElementById(
      "btn-confirm-delete",
    ) as HTMLButtonElement;
    this.deleteCancelBtn = document.getElementById(
      "btn-cancel-delete",
    ) as HTMLButtonElement;
    this.deleteCloseBtn = document.getElementById("modal-delete-close")!;
    this.deleteBg = this.deleteModal.querySelector(".modal-background")!;

    this.bindGlobalEvents();
    this.loadPokemons();
  }

  private bindGlobalEvents(): void {
    document
      .getElementById("btn-create")!
      .addEventListener("click", () => this.form.openCreate());

    this.deleteConfirmBtn.addEventListener("click", () => this.confirmDelete());

    this.deleteCancelBtn.addEventListener("click", () =>
      this.closeDeleteModal(),
    );

    this.deleteCloseBtn.addEventListener("click", () =>
      this.closeDeleteModal(),
    );

    this.deleteBg.addEventListener("click", () => this.closeDeleteModal());

    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        this.deleteModal.classList.contains("is-active")
      ) {
        this.closeDeleteModal();
      }
    });
  }

  private async loadPokemons(): Promise<void> {
    this.list.showLoading();

    try {
      const pokemons = await api.getAll(this.currentFilter || undefined);
      this.list.render(pokemons);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error al cargar";
      this.list.showError(msg);
      this.showToast(msg, "danger");
    }
  }

  private async handleFilterChange(type: string): Promise<void> {
    this.currentFilter = type;
    await this.loadPokemons();
  }

  private handleEdit(pokemon: Pokemon): void {
    this.isEditing = true;
    this.editingId = pokemon.id;
    this.form.openEdit(pokemon);
  }

  private handleDelete(pokemon: Pokemon): void {
    this.pendingDeleteId = pokemon.id;
    document.getElementById("delete-msg")!.textContent =
      `¿Eliminar a <strong>${pokemon.name}</strong> (ID: ${pokemon.id})?`;
    this.deleteModal.classList.add("is-active");
  }

  private async confirmDelete(): Promise<void> {
    if (this.pendingDeleteId === null) return;

    this.deleteConfirmBtn.classList.add("is-loading");
    this.deleteConfirmBtn.disabled = true;
    this.deleteCancelBtn.disabled = true;

    try {
      await api.delete(this.pendingDeleteId);
      this.showToast("Pokemon eliminado correctamente", "success");
      await this.loadPokemons();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error al eliminar";
      this.showToast(msg, "danger");
    } finally {
      this.deleteConfirmBtn.classList.remove("is-loading");
      this.deleteConfirmBtn.disabled = false;
      this.deleteCancelBtn.disabled = false;
      this.closeDeleteModal();
    }
  }

  private closeDeleteModal(): void {
    this.deleteModal.classList.remove("is-active");
    this.pendingDeleteId = null;
  }

  private async handleFormSubmit(
    dto: CreatePokemonDto | UpdatePokemonDto | PatchPokemonDto,
  ): Promise<void> {
    try {
      if (this.isEditing && this.editingId !== null) {
        await api.update(this.editingId, dto as UpdatePokemonDto);
        this.showToast("Pokemon actualizado correctamente", "success");
      } else {
        await api.create(dto as CreatePokemonDto);
        this.showToast("Pokemon creado correctamente", "success");
      }
      await this.loadPokemons();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error al guardar";
      this.showToast(msg, "danger");
    }
  }

  private onFormClose(): void {
    this.isEditing = false;
    this.editingId = null;
  }

  private showToast(message: string, type: "success" | "danger"): void {
    const container = document.getElementById("toast-container")!;
    const toast = document.createElement("div");
    toast.className = `notification is-${type} toast`;
    toast.innerHTML = `
      <button class="delete" aria-label="close"></button>
      ${message}
    `;
    toast.querySelector(".delete")!.addEventListener("click", () => {
      toast.remove();
    });
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new App();
});
