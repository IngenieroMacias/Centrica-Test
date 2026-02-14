
import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  filter,
  takeUntil,
  tap,
} from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { Customer } from '../../models/customer.model';
import { MockService } from '../../services/mock.service';

@Component({
  selector: 'app-customer-search',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './customer-search.component.html',
  styleUrls: ['./customer-search.component.scss'],
})
export class CustomerSearchComponent implements OnInit, OnDestroy {
  // input de texto solcitado
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  searchTerm = '';
  customers: Customer[] = [];
  selectedCustomer: Customer | null = null;
  loading = false;
  isSearching = false;

  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private mockService: MockService) {}

  ngOnInit(): void {
    this.initializeSearch();
  }

  /**
   * Inicializa la funcionalidad de búsqueda reactiva utilizando un Input observable.
   *
   * Esta función implementa un flujo de búsqueda optimizado con las siguientes características:
   *
   * 1. **Debounce Time (400ms)**: Espera 400 milisegundos después de que el usuario deja de escribir
   *    antes de emitir el valor. Esto evita llamadas innecesarias al servidor mientras el usuario escribe.
   *    aunque la prueba dice 4000ms es aconsejable un tiempo mas corto almenos de 300ms para que el cambio
   *    sea mas rapido.
   *
   * 2. **Distinct Until Changed**: Solo emite el valor si es diferente al anterior, evitando
   *    búsquedas redundantes con el mismo término.
   *
   * 3. **Mínimo 3 Caracteres**: Filtra y solo permite búsquedas cuando el término tiene al menos
   *    3 caracteres, mejorando la eficiencia y relevancia de los resultados.
   *
   * 4. **SwitchMap**: Cancela búsquedas anteriores si una nueva búsqueda se inicia antes de que
   *    la anterior termine, asegurando que solo se procese la búsqueda más reciente.
   *
   * @private
   * @memberof CustomerSearchComponent

   */


  private initializeSearch(): void {
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        tap((term: string) => {
          this.isSearching = term.length > 0;
          if (term.length < 3) {
            this.customers = [];
            this.loading = false;
            this.isSearching = false;
          }
        }),
        filter((term: string): boolean => term.length >= 3),
        tap(() => {
          this.loading = true;
        }),
        switchMap((term: string) => this.mockService.search(term.toLowerCase().trim()).pipe(tap())),
        takeUntil(this.destroy$),
      )
      .subscribe({
        next: (results) => {
          this.customers = results;
          this.loading = false;
          this.isSearching = false;
        },
        error: (error) => {
          this.customers = [];
          this.loading = false;
          this.isSearching = false;
        },
      });
  }

  onSearchChange(): void {
    if (this.searchTerm.length < 3) {
      this.customers = [];
      this.loading = false;
      this.isSearching = false;
    }

    if (this.selectedCustomer && this.searchTerm !== this.selectedCustomer.name) {
      this.selectedCustomer = null;
    }

    const normalizedTerm = this.searchTerm.trim().toLowerCase();
    this.searchSubject.next(normalizedTerm);
  }

  selectCustomer(customer: Customer): void {
    this.selectedCustomer = customer;
    this.searchTerm = customer.name;
    this.customers = [];
    this.loading = false;
    this.isSearching = false;
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.customers = [];
    this.selectedCustomer = null;
    this.loading = false;
    this.isSearching = false;
    this.searchSubject.next('');

    setTimeout(() => {
      this.searchInput?.nativeElement?.focus();
    });
  }

  get hasMinCharacters(): boolean {
    return this.searchTerm.length >= 3;
  }

  get showMinCharactersMessage(): boolean {
    return (
      this.searchTerm.length > 0 &&
      this.searchTerm.length < 3 &&
      !this.loading &&
      !this.selectedCustomer
    );
  }

  get showNoResults(): boolean {
    return (
      this.hasMinCharacters &&
      this.customers.length === 0 &&
      !this.loading &&
      !this.selectedCustomer
    );
  }

  get showResults(): boolean {
    return this.customers.length > 0 && !this.loading && !this.selectedCustomer;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
