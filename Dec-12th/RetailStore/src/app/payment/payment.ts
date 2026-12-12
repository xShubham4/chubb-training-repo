import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart-service';

@Component({
  selector: 'app-payment',
  imports: [FormsModule, RouterLink],
  templateUrl: './payment.html'
})
export class Payment {

  cartService = inject(CartService); // Dep Injection

  payment = {
    cardHolderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  };

  isOrderPlaced = false;

  orderTotal = 0;

  placeOrder() {
    this.orderTotal = this.cartService.getTotalAmount();
    this.cartService.clearCart();
    this.isOrderPlaced = true;
  }

}