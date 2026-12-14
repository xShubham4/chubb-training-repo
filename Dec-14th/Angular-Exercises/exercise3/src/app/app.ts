import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductStock } from './product-stock/product-stock';

@Component({
  imports: [ProductStock],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercise3');
}
