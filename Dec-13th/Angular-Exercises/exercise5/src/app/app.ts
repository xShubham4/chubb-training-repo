import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CityManagement } from './city-management/city-management';

@Component({
  imports: [CityManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercise5');
}
