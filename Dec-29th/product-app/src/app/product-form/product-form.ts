import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm {
  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  productId = Number(this.route.snapshot.paramMap.get('id'));
  errorMessage = signal('');

  productForm = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    category: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    thumbnail: ['', [Validators.required, Validators.pattern('https?://.+')]]
  });

  constructor() {
    if (this.productId) {
      this.productService.getProduct(this.productId).subscribe({
        next: data => this.productForm.patchValue(data),
        error: error => this.errorMessage.set(
          error.status === 404 ? 'Product not found' : 'Could not load product')
      });
    }
  }

  saveProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const product = this.productForm.getRawValue();
    const options = {
      next: () => this.router.navigate(['/']),
      error: () => this.errorMessage.set('Could not save product')
    };

    if (this.productId) {
      this.productService.updateProduct({ id: this.productId, ...product }).subscribe(options);
    } else {
      this.productService.addProduct(product).subscribe(options);
    }
  }
}