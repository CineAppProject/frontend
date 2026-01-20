import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PurchaseService } from '../../../purchasing/services/purchase.service';
import { Order } from '../../../purchasing/models/order.model';
import { Observable, of } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';

@Component({
    selector: 'app-admin-user-orders',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-5xl mx-auto">
        
        <div class="flex items-center justify-between mb-8">
           <div>
               <h1 class="text-3xl font-bold text-slate-900">Detalle de Compras</h1>
               <p class="text-slate-500 mt-1">Historial del usuario seleccionado</p>
           </div>
           <a routerLink="/admin/purchases" class="text-indigo-600 hover:text-indigo-500 font-medium">← Volver a usuarios</a>
        </div>

        <div *ngIf="orders$ | async as orders; else loading">
           
           <div *ngIf="orders.length === 0" class="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-200">
               <p class="text-slate-500 text-lg">Este usuario no tiene compras registradas.</p>
           </div>

           <div class="space-y-6">
              <div *ngFor="let order of orders" class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                 
                 <div class="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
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
export class AdminUserOrdersComponent implements OnInit {
    orders$!: Observable<Order[]>;

    constructor(
        private route: ActivatedRoute,
        private purchaseService: PurchaseService
    ) { }

    ngOnInit() {
        this.orders$ = this.route.paramMap.pipe(
            switchMap(params => {
                const userId = Number(params.get('userId'));
                return this.purchaseService.getOrders(userId).pipe(
                    catchError(() => of([]))
                );
            })
        );
    }
}
