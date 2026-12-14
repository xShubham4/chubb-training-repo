import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-product-stock',
  styleUrl: './product-stock.css',
  templateUrl: './product-stock.html',
})
export class ProductStock {
    products = [
    { id: 101, name: 'Laptop', stock: 10 },
    { id: 102, name: 'Mouse', stock: 0 },
    { id: 103, name: 'Keyboard', stock: 3 },
    { id: 104, name: 'Monitor', stock: 15 }
  ];
}
