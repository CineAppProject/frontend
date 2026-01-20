import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MovieService } from '../../../movies/services/movie.service';
import { Movie } from '../../../movies/models/movie.model';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-movie-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AsyncPipe],
  template: `
    <div class="p-8">
      <div class="flex justify-between items-center mb-8">
        <div class="flex items-center gap-4">
             <button (click)="goBack()" class="p-2 -ml-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all" title="Volver">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
             </button>
             <h1 class="text-3xl font-bold text-slate-800">Gestión de Películas</h1>
        </div>
        <button *ngIf="!showForm" (click)="openForm()" 
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors flex items-center gap-2">
          <span>+</span> Nueva Película
        </button>
      </div>


      <div *ngIf="showForm" class="bg-white rounded-xl shadow-lg border border-slate-100 p-6 mb-8">
        <h2 class="text-xl font-bold text-slate-800 mb-6">{{ isEditing ? 'Editar Película' : 'Nueva Película' }}</h2>
        <form [formGroup]="movieForm" (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div class="col-span-1 md:col-span-2">
               <label class="block text-sm font-medium text-slate-700 mb-1">Título</label>
               <input type="text" formControlName="title" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
            </div>

            <div class="col-span-1 md:col-span-2">
               <label class="block text-sm font-medium text-slate-700 mb-1">Descripción</label>
               <textarea formControlName="description" rows="3" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
            </div>

            <div>
               <label class="block text-sm font-medium text-slate-700 mb-1">Imagen</label>
               <input type="file" (change)="onFileSelected($event)" accept="image/*" class="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
               <p *ngIf="isEditing && currentMovieId" class="mt-1 text-xs text-slate-500">Deja en blanco para mantener la imagen actual.</p>
            </div>

          </div>

          <div class="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" (click)="closeForm()" class="px-4 py-2 text-slate-700 font-medium hover:bg-slate-100 rounded-lg transition-colors">Cancelar</button>
            <button type="submit" [disabled]="movieForm.invalid || (!isEditing && !selectedFile)" 
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isEditing ? 'Guardar Cambios' : 'Crear Película' }}
            </button>
          </div>
        </form>
      </div>


      <div *ngIf="!showForm" class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table class="min-w-full divide-y divide-slate-200">
          <thead class="bg-slate-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Película</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Estado</th>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-200" *ngIf="movies$ | async as movies">
            <tr *ngFor="let movie of movies" class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-16 w-10">
                    <img [src]="movie.image" class="h-16 w-10 rounded shadow-sm object-cover" alt="">
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-slate-900">{{ movie.title }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span [class]="movie.isEnable
                    ? 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800' 
                    : 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800'">
                  {{ movie.isEnable ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button (click)="editMovie(movie)" class="text-indigo-600 hover:text-indigo-900 mr-4">Editar</button>
                <button (click)="toggleStatus(movie)" 
                    [class]="movie.isEnable ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'">
                    {{ movie.isEnable ? 'Inhabilitar' : 'Habilitar' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class MovieManagementComponent implements OnInit {
  movies$: Observable<Movie[]> | undefined;
  showForm = false;
  isEditing = false;
  movieForm: FormGroup;
  currentMovieId: number | null | undefined = null;
  selectedFile: File | null = null;

  constructor(
    private movieService: MovieService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.movieForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      image: ['']
    });
  }

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movies$ = this.movieService.getAdminMovies();
  }
  openForm() {
    this.showForm = true;
    this.isEditing = false;
    this.currentMovieId = null;
    this.selectedFile = null;
    this.movieForm.reset();
  }

  closeForm() {
    this.showForm = false;
  }

  goBack() {
    if (this.showForm) {
      this.closeForm();
    } else {
      this.router.navigate(['/admin']);
    }
  }

  editMovie(movie: Movie) {
    this.showForm = true;
    this.isEditing = true;
    this.currentMovieId = movie.movieId;
    this.selectedFile = null;

    this.movieForm.patchValue({
      title: movie.title,
      description: movie.description,
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  toggleStatus(movie: Movie) {
    if (!movie.movieId) {
      console.error('Movie ID is missing:', movie);
      alert('Error: No se puede cambiar el estado porque la película no tiene ID.');
      return;
    }
    const action = movie.isEnable ? 'inhabilitar' : 'habilitar';
    if (confirm(`¿Estás seguro de que deseas ${action} esta película?`)) {
      const newStatus = !movie.isEnable;
      this.movieService.toggleMovieStatus(movie.movieId, newStatus).subscribe(() => {
        window.location.reload();
      });
    }
  }

  onSubmit() {
    if (this.movieForm.invalid) return;

    const formValue = this.movieForm.value;
    const movieData: Movie = {
      movieId: this.currentMovieId || undefined,
      title: formValue.title,
      description: formValue.description,
      image: '',
      isEnable: true
    };

    if (this.isEditing) {
      this.movieService.updateMovie(movieData, this.selectedFile).subscribe({
        next: () => {
          alert('Película actualizada exitosamente');
          window.location.reload();
        },
        error: (error) => {
          console.error('Error updating movie:', error);
          alert('Error al actualizar la película');
        }
      });
    } else {
      if (!this.selectedFile) {
        return;
      }
      this.movieService.addMovie(movieData, this.selectedFile).subscribe({
        next: () => {
          alert('Película creada exitosamente');
          this.loadMovies();
          this.closeForm();
        },
        error: (error) => {
          console.error('Error creating movie:', error);
          alert('Error al crear la película');
        }
      });
    }
  }
}
