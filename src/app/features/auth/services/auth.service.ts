import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User, LoginResponse } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private apiUrl = 'http://localhost:8080/api';

    constructor(private http: HttpClient) { }

    register(user: User): Observable<any> {
        return this.http.post('http://localhost:8080/api/users', user);
    }

    login(credentials: { email: string, password: string }): Observable<LoginResponse> {
        return this.http.post<LoginResponse>('http://localhost:8080/api/users/login', credentials).pipe(
            tap(response => {
                console.log('AuthService: Login raw response', response);
                if (response.response === 'SUCCESS') {
                    const normalizedUserType = response.userType === 'ADMIN' ? 'ADMIN' : 'CLIENT';

                    const currentUser = {
                        userId: response.userId,
                        name: response.name,
                        surname: response.surname,
                        email: response.email,
                        userType: normalizedUserType
                    };
                    localStorage.setItem('currentUser', JSON.stringify(currentUser));
                }
            })
        );
    }

    getCurrentUserId(): number {
        const userJson = localStorage.getItem('currentUser');
        if (userJson) {
            const user = JSON.parse(userJson);
            return user.userId || 2;
        }
        return 0;
    }

    isAuthenticated(): boolean {
        return !!localStorage.getItem('currentUser');
    }

    getCurrentUser(): any {
        const userJson = localStorage.getItem('currentUser');
        return userJson ? JSON.parse(userJson) : null;
    }

    logout(): void {
        localStorage.removeItem('currentUser');
    }
}
