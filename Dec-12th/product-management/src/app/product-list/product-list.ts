import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product-list',
  imports: [RouterLink],
  templateUrl: './product-list.html'
})
export class ProductList {

  productService = inject(ProductService);

  products = this.productService.getProducts();

}