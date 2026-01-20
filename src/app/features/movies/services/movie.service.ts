import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Movie } from '../models/movie.model';

@Injectable({
    providedIn: 'root'
})
export class MovieService {
    private apiUrl = 'http://localhost:8080/api/movies';

    constructor(private http: HttpClient) { }

    getMovies(): Observable<Movie[]> {
        return this.http.get<Movie[]>(this.apiUrl);
    }

    getAdminMovies(): Observable<Movie[]> {
        return this.http.get<Movie[]>(this.apiUrl);
    }

    addMovie(movie: Movie, image: File): Observable<Movie> {
        const formData = new FormData();
        formData.append('movie', JSON.stringify({
            title: movie.title,
            description: movie.description
        }));
        formData.append('image', image);

        return this.http.post<Movie>(this.apiUrl, formData);
    }

    updateMovie(movie: Movie, image?: File | null): Observable<Movie> {
        const url = `${this.apiUrl}/${movie.movieId}`;
        const formData = new FormData();
        formData.append('movie', JSON.stringify({
            title: movie.title,
            description: movie.description
        }));
        if (image) {
            formData.append('image', image);
        }

        return this.http.patch<Movie>(url, formData);
    }

    toggleMovieStatus(id: number, isEnable: boolean): Observable<Movie> {
        const url = `${this.apiUrl}/${id}`;
        const formData = new FormData();
        formData.append('movie', JSON.stringify({ isEnable }));
        return this.http.patch<Movie>(url, formData);
    }
}
