import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PurchaseService } from '../../services/purchase.service';
import { AuthService } from '../../../auth/services/auth.service';
import { Order } from '../../models/order.model';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
   selector: 'app-purchase-history',
   standalone: true,
   imports: [CommonModule, RouterLink],
   template: `
    <div class="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto">
        
        <div class="flex items-center justify-between mb-8">
           <h1 class="text-3xl font-bold text-slate-900">Mis Compras</h1>
           <a routerLink="/movies" class="text-indigo-600 hover:text-indigo-500 font-medium">← Volver al catálogo</a>
        </div>

        <div *ngIf="orders$ | async as orders; else loading">
           
           <div *ngIf="orders.length === 0" class="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
               <div class="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
               </div>
               <h3 class="text-lg font-medium text-slate-900">No tienes compras registradas</h3>
               <p class="text-slate-500 mt-2 mb-6">Parece que aún no has comprado boletos.</p>
               <a routerLink="/movies" class="inline-flex items-center justify-center px-5 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
                  Explorar Películas
               </a>
           </div>

           <div class="space-y-6">
              <div *ngFor="let order of orders" class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                 
                 <div class="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-opacity-50">
                    <div>
                       <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Orden #{{ order.orderId }}</span>
                       <div class="flex items-center gap-2 mt-1">
                          <span class="text-sm font-medium text-slate-700">Pago:</span>
                          <span class="px-2 py-0.5 rounded text-xs font-semibold" 
                                [ngClass]="{'bg-green-100 text-green-700': order.paymentMethod === 'CASH', 'bg-blue-100 text-blue-700': order.paymentMethod === 'CREDIT_CARD'}">
                             {{ order.paymentMethod === 'CREDIT_CARD' ? 'Tarjeta de Crédito' : 'Efectivo' }}
                          </span>
                       </div>
                    </div>
                    <div class="text-right">
                       <p class="text-sm font-bold text-slate-900">{{ order.tickets.length }} boletos</p>
                    </div>
                 </div>

                 <div class="p-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div *ngFor="let ticket of order.tickets" class="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                          <img [src]="ticket.movie.image" [alt]="ticket.movie.title" class="w-16 h-24 object-cover rounded-lg shadow-sm">
                          <div class="flex-1">
                             <h4 class="font-bold text-slate-900 text-sm mb-1">{{ ticket.movie.title }}</h4>
                             <p class="text-xs text-slate-500 line-clamp-2">{{ ticket.movie.description }}</p>
                             <div class="mt-2 text-xs font-mono text-slate-400">Ticket ID: {{ ticket.ticketId }}</div>
                          </div>
                       </div>
                    </div>
                 </div>

              </div>
           </div>

        </div>

        <ng-template #loading>
           <div class="flex justify-center items-center h-64">
              <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
           </div>
        </ng-template>

      </div>
    </div>
  `
})
export class PurchaseHistoryComponent implements OnInit {
   orders$!: Observable<Order[]>;

   constructor(
      private purchaseService: PurchaseService,
      private authService: AuthService
   ) { }

   ngOnInit() {
      const userId = this.authService.getCurrentUserId();
      if (userId) {
         this.orders$ = this.purchaseService.getOrders(userId).pipe(
            catchError(err => {
               console.error('Error fetching orders', err);
               return of([]);
            })
         );
      } else {
         this.orders$ = of([]);
      }
   }
}
