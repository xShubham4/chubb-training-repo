import { Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { ProductForm } from './product-form/product-form';

export const routes: Routes = [
  { path: '', component: Products },
  { path: 'products/add', component: ProductForm },
  { path: 'products/edit/:id', component: ProductForm },
  { path: 'products/:id', component: ProductDetails },
  { path: '**', redirectTo: '' }
];