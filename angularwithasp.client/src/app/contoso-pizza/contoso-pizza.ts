import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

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
export class ContosoPizza implements OnInit {
  public pizzas: Pizza[] | null = null;
  public errorMessage: string | null = null;
  public newPizzaName = '';
  public newPizzaGlutenFree = false;
  public isSubmitting = false;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadPizzas();
  }

  loadPizzas(): void {
    this.http.get<Pizza[]>('/pizza').subscribe({
      next: (result) => {
        this.pizzas = result;
        this.errorMessage = null;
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

  deletePizza(id: number): void {
    this.http.delete(`/pizza/${id}`).subscribe({
      next: () => {
        this.pizzas = (this.pizzas ?? []).filter((pizza) => pizza.id !== id);
        this.errorMessage = null;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to delete pizza.', error);
        this.errorMessage = 'Unable to delete pizza. Please try again.';
        this.cdr.markForCheck();
      },
    });
  }
}
