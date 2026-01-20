import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
   selector: 'app-admin-dashboard',
   standalone: true,
   imports: [CommonModule, RouterLink],
   template: `
    <div class="min-h-screen bg-slate-100 flex">

      <aside class="w-64 bg-slate-900 text-white min-h-screen hidden md:block">
         <div class="p-6">
            <h2 class="text-2xl font-bold tracking-tight text-blue-400">Panel Admin</h2>
            <p class="text-xs text-slate-500 mt-1">Gestión Centralizada</p>
         </div>
         <nav class="mt-6 px-4 space-y-2">
            <a routerLink="./" class="block px-4 py-3 rounded-lg bg-blue-600 text-white font-medium shadow-md">
               <span class="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" />
                     <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" />
                  </svg>
                  Dashboard
               </span>
            </a>
            <a routerLink="movies" class="block px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
               <span class="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                  </svg>
                  Películas
               </span>
            </a>
            <a routerLink="users" class="block px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
               <span class="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                  Usuarios
               </span>
            </a>
             <a routerLink="purchases" class="block px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
               <span class="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                     <path fill-rule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clip-rule="evenodd" />
                  </svg>
                  Compras
               </span>
            </a>
         </nav>
      </aside>


      <main class="flex-1 p-8">
         <header class="flex justify-between items-center mb-8">
            <h1 class="text-3xl font-bold text-slate-800">Bienvenido, Administrador</h1>
            <div class="flex items-center gap-4">
               <button (click)="logout()" class="text-sm font-semibold text-slate-600 hover:text-red-600 transition-colors">Cerrar Sesión</button>
               <div class="h-10 w-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">A</div>
            </div>
         </header>


         <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <div routerLink="movies" class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
               <div class="h-12 w-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
               </div>
               <h3 class="text-lg font-bold text-slate-900 mb-1">Gestión de Películas</h3>
               <p class="text-sm text-slate-500 mb-4">Crear, modificar, inhabilitar y subir imágenes de cartelera.</p>
               <span class="text-indigo-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                  Ir al módulo <span class="ml-1">→</span>
               </span>
            </div>


            <div routerLink="users" class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
               <div class="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
               </div>
               <h3 class="text-lg font-bold text-slate-900 mb-1">Gestión de Clientes</h3>
               <p class="text-sm text-slate-500 mb-4">Consultar base de datos de usuarios e inhabilitar accesos.</p>
               <span class="text-emerald-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                  Ir al módulo <span class="ml-1">→</span>
               </span>
            </div>


            <div routerLink="purchases" class="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
               <div class="h-12 w-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
               </div>
               <h3 class="text-lg font-bold text-slate-900 mb-1">Historial de Compras</h3>
               <p class="text-sm text-slate-500 mb-4">Auditar transacciones y compras realizadas por clientes.</p>
               <span class="text-orange-600 font-semibold text-sm flex items-center group-hover:gap-2 transition-all">
                  Ir al módulo <span class="ml-1">→</span>
               </span>
            </div>
         </div>


         <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 class="text-lg font-bold text-slate-900 mb-4">Actividad Reciente</h3>
            <div class="space-y-4">
               <div class="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div class="flex items-center gap-3">
                     <div class="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">U</div>
                     <div>
                        <p class="text-sm font-medium text-slate-900">Nuevo usuario registrado</p>
                        <p class="text-xs text-slate-500">Juan Pérez - hace 5 min</p>
                     </div>
                  </div>
                  <span class="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded-full">Nuevo</span>
               </div>
                <div class="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div class="flex items-center gap-3">
                     <div class="h-8 w-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">C</div>
                     <div>
                        <p class="text-sm font-medium text-slate-900">Compra de boletos</p>
                        <p class="text-xs text-slate-500">Avatar 2 - hace 12 min</p>
                     </div>
                  </div>
                  <span class="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Venta</span>
               </div>
            </div>
         </div>

      </main>
    </div>
  `
})
export class AdminDashboardComponent {
   constructor(private authService: AuthService, private router: Router) { }

   logout() {
      this.authService.logout();
      this.router.navigate(['/']);
   }
}
