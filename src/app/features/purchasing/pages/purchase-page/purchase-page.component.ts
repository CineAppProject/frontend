import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovieService } from '../../../movies/services/movie.service';
import { Movie } from '../../../movies/models/movie.model';
import { Observable } from 'rxjs';
import { PurchaseService } from '../../services/purchase.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-purchase-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl mx-auto">
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div class="bg-slate-900 px-8 py-6">
            <h1 class="text-3xl font-bold text-white">Comprar Boletos</h1>
            <p class="text-slate-400 mt-2">Completa tu compra para disfrutar de la película</p>
          </div>

          <form [formGroup]="purchaseForm" (ngSubmit)="onSubmit()" class="p-8 space-y-8" autocomplete="off">
            
            <!-- Step 1: Movie Selection -->
            <div class="space-y-4">
              <h2 class="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-2">1. Selección de Película</h2>
              
              <div *ngIf="selectedMovie" class="bg-slate-50 p-4 rounded-lg flex gap-4 border border-slate-200">
                <img [src]="selectedMovie.image" alt="Poster" class="w-24 h-36 object-cover rounded shadow-sm"         
                     onerror="this.src='https://via.placeholder.com/150x225?text=No+Image'">
                <div>
                  <h3 class="text-lg font-bold text-slate-900">{{ selectedMovie.title }}</h3>
                  <p class="text-sm text-slate-600 mt-1 line-clamp-3">{{ selectedMovie.description }}</p>
                </div>
              </div>

              <div *ngIf="!selectedMovie">
                 <label class="block text-sm font-medium text-slate-700 mb-1">Seleccionar Película</label>
                 <select formControlName="movieId" (change)="onMovieChange($event)" class="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 px-4 py-3">
                    <option value="">Seleccione una película...</option>
                    <option *ngFor="let movie of movies$ | async" [value]="movie.movieId">{{ movie.title }}</option>
                 </select>
              </div>
            </div>

            <!-- Step 2: Tickets -->
            <div class="space-y-4">
               <h2 class="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-2">2. Cantidad de Boletos</h2>
               <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">Número de boletos</label>
                  <input type="number" formControlName="tickets" min="1" max="10" class="w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 px-4 py-3" placeholder="Ej. 2">
               </div>
            </div>

            <!-- Step 3: Payment Method -->
            <div class="space-y-4">
               <h2 class="text-xl font-semibold text-slate-800 border-b border-slate-200 pb-2">3. Método de Pago</h2>
               
               <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <!-- Credit Card Option -->
                  <label class="relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200"
                         [ngClass]="{'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600': purchaseForm.get('paymentMethod')?.value === 'CREDIT_CARD', 'border-slate-200 hover:border-slate-300': purchaseForm.get('paymentMethod')?.value !== 'CREDIT_CARD'}">
                     <input type="radio" formControlName="paymentMethod" value="CREDIT_CARD" class="sr-only">
                     <div class="flex items-center gap-4 w-full">
                        <div class="p-2 bg-white rounded-lg shadow-sm text-indigo-600">
                           <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                           </svg>
                        </div>
                        <div class="flex flex-col">
                           <span class="font-bold text-slate-900">Tarjeta de Crédito</span>
                           <span class="text-xs text-slate-500">Visa, Mastercard, Amex</span>
                        </div>
                        <div class="ml-auto" *ngIf="purchaseForm.get('paymentMethod')?.value === 'CREDIT_CARD'">
                           <div class="h-5 w-5 bg-indigo-600 rounded-full flex items-center justify-center">
                              <svg class="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                              </svg>
                           </div>
                        </div>
                     </div>
                  </label>

                  <!-- Cash Option -->
                  <label class="relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200"
                         [ngClass]="{'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600': purchaseForm.get('paymentMethod')?.value === 'CASH', 'border-slate-200 hover:border-slate-300': purchaseForm.get('paymentMethod')?.value !== 'CASH'}">
                     <input type="radio" formControlName="paymentMethod" value="CASH" class="sr-only">
                     <div class="flex items-center gap-4 w-full">
                        <div class="p-2 bg-white rounded-lg shadow-sm text-emerald-600">
                           <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                           </svg>
                        </div>
                        <div class="flex flex-col">
                           <span class="font-bold text-slate-900">Efectivo</span>
                           <span class="text-xs text-slate-500">Pago en taquilla</span>
                        </div>
                        <div class="ml-auto" *ngIf="purchaseForm.get('paymentMethod')?.value === 'CASH'">
                           <div class="h-5 w-5 bg-indigo-600 rounded-full flex items-center justify-center">
                              <svg class="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                              </svg>
                           </div>
                        </div>
                     </div>
                  </label>
               </div>
            </div>

            <!-- Actions -->
            <div class="pt-6 flex items-center justify-end gap-4 border-t border-slate-100">
               <button type="button" (click)="goBack()" class="px-6 py-2 text-slate-700 hover:bg-slate-100 rounded-lg font-medium transition-colors">
                  Cancelar
               </button>
               <button type="submit" [disabled]="purchaseForm.invalid" class="px-8 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Confirmar Compra
               </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  `
})
export class PurchasePageComponent implements OnInit {
  purchaseForm: FormGroup;
  movies$: Observable<Movie[]> | undefined;
  selectedMovie: Movie | undefined;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private purchaseService: PurchaseService,
    private authService: AuthService
  ) {
    this.purchaseForm = this.fb.group({
      movieId: ['', Validators.required],
      tickets: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
      paymentMethod: ['CREDIT_CARD', Validators.required]
    });
  }

  ngOnInit(): void {
    this.movies$ = this.movieService.getMovies();

    this.route.queryParams.subscribe(params => {
      const movieId = params['movieId'];
      if (movieId) {
        this.purchaseForm.patchValue({ movieId: +movieId });
        this.movieService.getMovies().subscribe(movies => {
          this.selectedMovie = movies.find(m => m.movieId === +movieId);
        });
      }
    });
  }

  onMovieChange(event: any) {
    const movieId = event.target.value;
    if (movieId) {
      this.movieService.getMovies().subscribe(movies => {
        this.selectedMovie = movies.find(m => m.movieId === +movieId);
      });
    } else {
      this.selectedMovie = undefined;
    }
  }

  onSubmit() {
    if (this.purchaseForm.valid) {
      const formValue = this.purchaseForm.value;
      const movieId = +formValue.movieId;
      const ticketsCount = +formValue.tickets;

      const ticketList = Array(ticketsCount).fill({ movieId: movieId });

      const purchasePayload = {
        userId: this.authService.getCurrentUserId(),
        paymentMethod: formValue.paymentMethod,
        ticketList: ticketList
      };

      console.log('Sending Purchase Payload:', purchasePayload);

      this.purchaseService.createPurchase(purchasePayload).subscribe({
        next: (response) => {
          console.log('Purchase successful', response);
          alert('¡Compra realizada con éxito! Disfruta tu película.');
          this.router.navigate(['/movies']);
        },
        error: (err) => {
          console.error('Purchase failed', err);
          alert('Error al procesar la compra. Intente nuevamente.');
        }
      });
    } else {
      this.purchaseForm.markAllAsTouched();
    }
  }

  goBack() {
    this.router.navigate(['/movies']);
  }
}
