import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../../auth/models/user.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-purchase-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto">
        
        <div class="flex items-center justify-between mb-8">
           <div>
               <h1 class="text-3xl font-bold text-slate-900">Historial Global de Compras</h1>
               <p class="text-slate-500 mt-1">Seleccione un usuario para auditar sus transacciones</p>
           </div>
           <a routerLink="/admin" class="text-indigo-600 hover:text-indigo-500 font-medium">← Volver al Dashboard</a>
        </div>

        <div *ngIf="users$ | async as users; else loading">
           
           <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table class="min-w-full divide-y divide-slate-200">
                    <thead class="bg-slate-50">
                        <tr>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Usuario</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Email</th>
                            <th scope="col" class="px-6 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-slate-200">
                        <tr *ngFor="let user of users" class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="flex items-center">
                                    <div class="h-10 w-10 flex-shrink-0 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                                        {{ user.name ? user.name.charAt(0).toUpperCase() : 'U' }}
                                    </div>
                                    <div class="ml-4">
                                        <div class="text-sm font-medium text-slate-900">{{ user.name || 'Sin Nombre' }} {{ user.surname || '' }}</div>
                                        <div class="text-sm text-slate-500 sm:hidden">{{ user.email }}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                                <div class="text-sm text-slate-500">{{ user.email }}</div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <a [routerLink]="['/admin/purchases', user.userId]" 
                                   class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition-colors">
                                    Consultar Compras
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
                
                <div *ngIf="users.length === 0" class="px-6 py-12 text-center">
                    <p class="text-slate-500">No se encontraron usuarios registrados.</p>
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
export class PurchaseListComponent implements OnInit {
    users$!: Observable<User[]>;

    constructor(private userService: UserService) { }

    ngOnInit() {
        this.users$ = this.userService.getUsers();
    }
}
