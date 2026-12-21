import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Discount } from '../discount';

@Component({
  selector: 'app-product',
  imports: [DecimalPipe],
  templateUrl: './product.html'
})
export class Product {
  private discountService = inject(Discount);

  price = 2000;
  finalPrice = signal<number | null>(null);

  calculateFinalPrice(): void {
    const discount = this.discountService.getDiscountPercentage();
    this.finalPrice.set(this.price - (this.price * discount) / 100);
  }
}