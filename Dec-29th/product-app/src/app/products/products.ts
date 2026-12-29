import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../product';
import { Product } from '../product.model';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  private productService = inject(ProductService);
  products = signal<Product[]>([]);
  errorMessage = signal('');

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: data => this.products.set(data),
      error: () => this.errorMessage.set('Could not load products')
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Delete this product?')) {
      return;
    }

    this.productService.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: () => this.errorMessage.set('Could not delete product')
    });
  }
}