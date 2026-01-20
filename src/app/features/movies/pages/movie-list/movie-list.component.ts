import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie.model';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
   selector: 'app-movie-list',
   standalone: true,
   imports: [CommonModule, MovieCardComponent, ReactiveFormsModule, RouterLink],
   template: `
    <div class="min-h-screen bg-slate-50">
      <nav class="bg-white shadow-sm sticky top-0 z-10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
             <div class="flex items-center">
                 <span class="text-2xl font-extrabold text-blue-600 tracking-tight">CineApp</span>
             </div>
             <div class="hidden md:flex space-x-8">
                <a routerLink="/movies" class="text-slate-900 font-medium hover:text-blue-600 transition-colors">Películas</a>
                <a routerLink="/purchase/my-purchases" class="text-slate-500 font-medium hover:text-blue-600 transition-colors">Mis Compras</a>
             </div>
             <div class="flex items-center gap-3">
                <div class="flex flex-col items-end mr-1 hidden sm:flex" [title]="userEmail">
                    <span class="text-sm font-bold text-slate-800">Hola, {{ userName }}</span>
                    <span class="text-xs text-slate-500 max-w-[150px] truncate" *ngIf="userEmail">{{ userEmail }}</span>
                </div>
                <div class="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white" [title]="userEmail">
                   {{ userInitial }}
                </div>
                <button (click)="logout()" class="ml-2 p-2 text-slate-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors" title="Cerrar Sesión">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
             </div>
          </div>
        </div>
      </nav>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <div class="mb-8 text-center sm:text-left">
            <h1 class="text-3xl font-bold text-slate-900">En Cartelera</h1>
            <p class="mt-2 text-slate-600 mb-6">Disfruta de los últimos estrenos en nuestra salas.</p>
            
            <div class="relative w-full sm:w-96 group">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg class="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
                    </svg>
                </div>
                <input 
                    [formControl]="searchControl"
                    type="text" 
                    placeholder="Buscar película..." 
                    class="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-full leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm shadow-sm hover:shadow-md transition-all duration-200 ease-in-out"
                >
            </div>
         </div>

         <ng-container *ngIf="filteredMovies$ | async as movies; else loading">
            <div *ngIf="movies.length > 0; else noResults" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center sm:justify-items-stretch">
                <app-movie-card *ngFor="let movie of movies" [movie]="movie"></app-movie-card>
            </div>
            <ng-template #noResults>
                <div class="text-center py-12">
                    <p class="text-slate-500 text-lg">No se encontraron películas que coincidan con tu búsqueda.</p>
                </div>
            </ng-template>
         </ng-container>

         <ng-template #loading>
            <div class="flex justify-center items-center h-64">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
         </ng-template>
      </main>
    </div>
  `
})
export class MovieListComponent implements OnInit {
   filteredMovies$!: Observable<Movie[]>;
   searchControl = new FormControl('');
   userEmail: string = '';
   userName: string = '';
   userInitial: string = 'U';

   constructor(
      private movieService: MovieService,
      private authService: AuthService,
      private router: Router
   ) { }

   ngOnInit(): void {
      const user = this.authService.getCurrentUser();
      if (user) {
         this.userEmail = user.email || '';
         this.userName = user.name || 'Usuario';
         this.userInitial = (user.name ? user.name.charAt(0) : (user.email ? user.email.charAt(0) : 'U')).toUpperCase();
      }

      const movies$ = this.movieService.getMovies();
      const searchTerm$ = this.searchControl.valueChanges.pipe(startWith(''));

      this.filteredMovies$ = combineLatest([movies$, searchTerm$]).pipe(
         map(([movies, term]) => {
            const searchTerm = (term || '').toLowerCase();
            return movies.filter(movie =>
               movie.title.toLowerCase().includes(searchTerm) ||
               movie.description.toLowerCase().includes(searchTerm)
            );
         })
      );
   }

   logout() {
      this.authService.logout();
      this.router.navigate(['/']);
   }
}
