import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../product-service';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html'
})
export class Home {

  productService = inject(ProductService);

  cartService = inject(CartService);

  categories = ['Electronics', 'Mobiles', 'Accessories'];

  featuredProducts = this.productService.getProducts().slice(0, 4);

  addToCart(productId: number) {
    this.cartService.addToCart(productId);
  }

}