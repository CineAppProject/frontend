import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/order.model';

@Injectable({
    providedIn: 'root'
})
export class PurchaseService {

    private apiUrl = 'http://localhost:8080/api/orders';

    constructor(private http: HttpClient) { }

    createPurchase(purchasePayload: any): Observable<any> {
        return this.http.post(this.apiUrl, purchasePayload);
    }

    getOrders(userId: number): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/${userId}`);
    }

    getAllOrders(): Observable<Order[]> {
        return this.http.get<Order[]>(this.apiUrl);
    }
}
