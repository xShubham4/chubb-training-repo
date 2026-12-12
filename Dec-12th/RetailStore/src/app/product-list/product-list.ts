import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../product-service';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.html'
})
export class ProductList {

  activatedRoute = inject(ActivatedRoute);

  productService = inject(ProductService); // Dep Injection

  cartService = inject(CartService);

  searchText = '';

  products = this.productService.getProducts();

  constructor() {
    this.activatedRoute.queryParamMap.subscribe(queryParams => {
      this.searchText = queryParams.get('search') ?? '';
      this.products = this.productService.searchProducts(this.searchText);
    });
  }

  addToCart(productId: number) {
    this.cartService.addToCart(productId);
  }

}