import { Service } from '@angular/core';

@Service()
export class ProductService {

  products = [
    { id: 101, name: 'Laptop', price: 55000 },
    { id: 102, name: 'Smartphone', price: 25000 },
    { id: 103, name: 'Monitor', price: 12000 },
    { id: 104, name: 'Keyboard', price: 1500 },
    { id: 105, name: 'Mouse', price: 800 }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(productId: number) {
    return this.products.find(product => product.id === productId);
  }

}