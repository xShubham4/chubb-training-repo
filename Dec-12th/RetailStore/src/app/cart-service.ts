import { Service, inject } from '@angular/core';
import { ProductService } from './product-service';

@Service()
export class CartService {

  productService = inject(ProductService);

  cartItems: { id: number; name: string; price: number; image: string; quantity: number }[] = [];

  addToCart(productId: number) {
    const existingItem = this.cartItems.find(item => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
      return;
    }

    const product = this.productService.getProductById(productId);

    if (product) {
      this.cartItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
  }

  removeFromCart(productId: number) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
  }

  getTotalAmount() {
    let totalAmount = 0;

    for (const item of this.cartItems) {
      totalAmount += item.price * item.quantity;
    }

    return totalAmount;
  }

  getTotalItemCount() {
    let totalItemCount = 0;

    for (const item of this.cartItems) {
      totalItemCount += item.quantity;
    }

    return totalItemCount;
  }

  clearCart() {
    this.cartItems = [];
  }

}