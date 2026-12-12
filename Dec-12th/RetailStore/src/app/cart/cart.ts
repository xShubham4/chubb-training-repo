import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html'
})
export class Cart {

  cartService = inject(CartService); // Dep Injection

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }

}