import { Routes, UrlSegment } from '@angular/router';
import { findCategory, findProduct } from './core/catalogue';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  {
    path: 'order',
    title: 'Your order',
    loadComponent: () => import('./pages/order-page').then((m) => m.OrderPage),
  },
  {
    path: 'contact',
    title: 'Contact',
    loadComponent: () => import('./pages/contact').then((m) => m.Contact),
  },
  {
    path: ':category',
    canMatch: [(_: unknown, [c]: UrlSegment[]) => !!findCategory(c.path)],
    loadComponent: () => import('./pages/category-page').then((m) => m.CategoryPage),
  },
  {
    path: ':category/:product',
    canMatch: [(_: unknown, [c, p]: UrlSegment[]) => !!p && !!findProduct(c.path, p.path)],
    loadComponent: () => import('./pages/product-page').then((m) => m.ProductPage),
  },
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
