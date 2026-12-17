import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';

@Component({
  selector: 'app-root',
  imports: [GradePipe, FileSizePipe, DiscountPipe, CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  marks = 85;
  bytes = 2048;
  price = 8000;
}