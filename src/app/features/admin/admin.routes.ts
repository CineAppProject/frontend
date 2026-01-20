import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

export const ADMIN_ROUTES: Routes = [
    {
        path: '',
        component: AdminDashboardComponent
    },
    {
        path: 'movies',
        loadComponent: () => import('./pages/movie-management/movie-management.component').then(m => m.MovieManagementComponent)
    },
    {
        path: 'users',
        loadComponent: () => import('./pages/user-management/user-management.component').then(m => m.UserManagementComponent)
    },
    {
        path: 'purchases',
        loadComponent: () => import('./pages/purchase-list/purchase-list.component').then(m => m.PurchaseListComponent)
    },
    {
        path: 'purchases/:userId',
        loadComponent: () => import('./pages/admin-user-orders/admin-user-orders.component').then(m => m.AdminUserOrdersComponent)
    }
];
