import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';

export interface Pizza {
  id: number;
  name: string | null;
  isGlutenFree: boolean;
}

@Component({
  selector: 'app-contoso-pizza',
  standalone: false,
  templateUrl: './contoso-pizza.html',
  styleUrl: './contoso-pizza.css',
})
export class ContosoPizza implements OnInit, OnDestroy {
  @Output() pizzaCountChange = new EventEmitter<number>();

  public pizzas: Pizza[] | null = null;
  public errorMessage: string | null = null;
  public newPizzaName = '';
  public newPizzaGlutenFree = false;
  public isSubmitting = false;

  public activeFilter: 'all' | 'gluten-free' | 'regular' = 'all';

  public editingId: number | null = null;
  public editName = '';
  public editGlutenFree = false;

  public toastMessage: string | null = null;
  public lastDeletedPizza: Pizza | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPizzas();
  }

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  get totalCount(): number {
    return this.pizzas?.length ?? 0;
  }

  get glutenFreeCount(): number {
    return (this.pizzas ?? []).filter((p) => p.isGlutenFree).length;
  }

  get regularCount(): number {
    return (this.pizzas ?? []).filter((p) => !p.isGlutenFree).length;
  }

  get filteredPizzas(): Pizza[] {
    if (!this.pizzas) {
      return [];
    }

    switch (this.activeFilter) {
      case 'gluten-free':
        return this.pizzas.filter((p) => p.isGlutenFree);
      case 'regular':
        return this.pizzas.filter((p) => !p.isGlutenFree);
      default:
        return this.pizzas;
    }
  }

  loadPizzas(): void {
    this.http.get<Pizza[]>('/pizza').subscribe({
      next: (result) => {
        this.pizzas = result;
        this.errorMessage = null;
        this.pizzaCountChange.emit(result.length);
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load pizzas.', error);
        this.errorMessage = 'Unable to load pizzas. Please try again later.';
        this.cdr.markForCheck();
      },
    });
  }

  addPizza(): void {
    const trimmedName = this.newPizzaName.trim();
    if (!trimmedName || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.http
      .post<Pizza>('/pizza', {
        id: 0,
        name: trimmedName,
        isGlutenFree: this.newPizzaGlutenFree,
      })
      .subscribe({
        next: (created) => {
          this.pizzas = [...(this.pizzas ?? []), created];
          this.newPizzaName = '';
          this.newPizzaGlutenFree = false;
          this.isSubmitting = false;
          this.errorMessage = null;
          this.pizzaCountChange.emit(this.pizzas.length);
          this.showToast('Pizza Added Successfully');
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          console.error('Unable to add pizza.', error);
          this.errorMessage = 'Unable to add pizza. Please try again.';
          this.isSubmitting = false;
          this.cdr.markForCheck();
        },
      });
  }

  startEdit(pizza: Pizza): void {
    this.editingId = pizza.id;
    this.editName = pizza.name ?? '';
    this.editGlutenFree = pizza.isGlutenFree;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editName = '';
    this.editGlutenFree = false;
  }

  saveEdit(id: number): void {
    const trimmed = this.editName.trim();
    if (!trimmed) {
      return;
    }

    const updatedPizza: Pizza = {
      id,
      name: trimmed,
      isGlutenFree: this.editGlutenFree,
    };

    this.http.put(`/pizza/${id}`, updatedPizza).subscribe({
      next: () => {
        this.pizzas = (this.pizzas ?? []).map((p) => (p.id === id ? updatedPizza : p));
        this.cancelEdit();
        this.errorMessage = null;
        this.showToast('Pizza Updated Successfully');
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to update pizza.', error);
        this.errorMessage = 'Unable to update pizza. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }

  deletePizza(pizza: Pizza): void {
    this.http.delete(`/pizza/${pizza.id}`).subscribe({
      next: () => {
        this.pizzas = (this.pizzas ?? []).filter((item) => item.id !== pizza.id);
        this.errorMessage = null;
        this.pizzaCountChange.emit(this.pizzas.length);
        this.showToast(`Removed "${pizza.name ?? 'Pizza'}"`, pizza);
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to delete pizza.', error);
        this.errorMessage = 'Unable to delete pizza. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }

  undoDelete(): void {
    if (!this.lastDeletedPizza) {
      return;
    }

    const restore = this.lastDeletedPizza;
    this.lastDeletedPizza = null;
    this.http
      .post<Pizza>('/pizza', {
        id: 0,
        name: restore.name,
        isGlutenFree: restore.isGlutenFree,
      })
      .subscribe({
        next: (restored) => {
          this.pizzas = [...(this.pizzas ?? []), restored];
          this.pizzaCountChange.emit(this.pizzas.length);
          this.showToast('Pizza Restored');
          this.cdr.markForCheck();
        },
        error: (error: unknown) => {
          console.error('Unable to restore pizza.', error);
          this.errorMessage = 'Unable to restore pizza.';
          this.cdr.markForCheck();
        },
      });
  }

  clearInput(): void {
    this.newPizzaName = '';
  }

  private showToast(message: string, deletedPizza: Pizza | null = null): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastMessage = message;
    this.lastDeletedPizza = deletedPizza;
    this.toastTimer = setTimeout(() => {
      this.toastMessage = null;
      this.lastDeletedPizza = null;
      this.cdr.markForCheck();
    }, 4500);
  }
}
