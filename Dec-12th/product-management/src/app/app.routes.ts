import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';
import { Notfound } from './notfound/notfound';
import { Products } from './products/products';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'product-details/:id/:name', component: ProductDetails },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'product-details', component: ProductDetails },
  { path: '**', component: Notfound }
];