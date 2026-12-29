import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../product';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html'
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  product = signal<Product | null>(null);
  errorMessage = signal('');

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProduct(id).subscribe({
      next: data => this.product.set(data),
      error: error => this.errorMessage.set(
        error.status === 404 ? 'Product not found' : 'Could not load product')
    });
  }
}