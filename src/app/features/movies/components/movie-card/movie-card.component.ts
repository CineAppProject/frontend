import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 w-64 h-full flex flex-col group cursor-pointer">
      <div class="relative overflow-hidden aspect-[2/3]">
        <img [src]="movie.image" [alt]="movie.title" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500">
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
             <button (click)="buyTicket($event)" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                Comprar
             </button>
        </div>
      </div>
      <div class="p-4 flex flex-col flex-1">
        <h3 class="text-lg font-bold text-slate-900 truncate mb-1" [title]="movie.title">{{ movie.title }}</h3>
        <p class="text-sm text-slate-500 line-clamp-2 mb-3">{{ movie.description }}</p>
      </div>
    </div>
  `
})
export class MovieCardComponent {
  @Input() movie!: Movie;

  constructor(private router: Router) { }

  buyTicket(event: Event) {
    event.stopPropagation();
    this.router.navigate(['/purchase'], { queryParams: { movieId: this.movie.movieId } });
  }
}
