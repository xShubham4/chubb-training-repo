import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product-service';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html'
})
export class ProductDetails {

  activatedRoute = inject(ActivatedRoute);

  router = inject(Router); // Dep Injection

  productService = inject(ProductService);

  cartService = inject(CartService);

  productId = Number(this.activatedRoute.snapshot.paramMap.get('id'));

  productName = this.activatedRoute.snapshot.paramMap.get('name') ?? '';

  product = this.productService.getProductByIdAndName(this.productId, this.productName);

  addToCart() {
    this.cartService.addToCart(this.productId);
  }

  goBack() {
    this.router.navigate(['/products']);
  }

}