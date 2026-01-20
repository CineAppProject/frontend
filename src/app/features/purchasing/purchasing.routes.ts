import { Routes } from '@angular/router';

export const PURCHASING_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/purchase-page/purchase-page.component').then(m => m.PurchasePageComponent)
    },
    {
        path: 'my-purchases',
        loadComponent: () => import('./pages/purchase-history/purchase-history.component').then(m => m.PurchaseHistoryComponent)
    }
];
