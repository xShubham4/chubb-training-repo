import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalcComp } from './calc-comp/calc-comp';

@Component({
  imports: [RouterOutlet, CalcComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
}
