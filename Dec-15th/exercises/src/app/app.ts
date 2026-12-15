import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Exercise1 } from './exercise1/exercise1';
import { Exercise4 } from './exercise4/exercise4';
import { Exercise5 } from './exercise5/exercise5';
import { Exercise2 } from './exercise2/exercise2';
import { Exercise3 } from './exercise3/exercise3';
@Component({
  imports: [Exercise1, Exercise2, Exercise3, Exercise4, Exercise5],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercises');
}
