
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
    this.deleteConfirmBtn = document.getElementById("btn-confirm-delete") as HTMLButtonElement;
    this.deleteCancelBtn = document.getElementById("btn-cancel-delete") as HTMLButtonElement;
  this.deleteCloseBtn = document.getElementById("modal-delete-close")!;
  this.deleteBg = document.getElementById("modal-delete-bg")!;

  this.bindGlobalEvents();
  this.loadPokemons();
  }
};
