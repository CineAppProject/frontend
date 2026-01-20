import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../auth/models/user.model';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiUrl = 'http://localhost:8080/api/users';

    constructor(private http: HttpClient) { }

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    toggleUserStatus(id: number, isEnable: boolean): Observable<User> {
        const url = `${this.apiUrl}/${id}/status`;
        return this.http.patch<User>(url, { isEnable });
    }
}
