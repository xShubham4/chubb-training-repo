import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserSearch } from './user-search/user-search';

@Component({
  imports: [UserSearch],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');
}
