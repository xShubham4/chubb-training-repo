import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DayOfWeek } from './day-of-week/day-of-week';

@Component({
  imports: [DayOfWeek],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercise4');
}
