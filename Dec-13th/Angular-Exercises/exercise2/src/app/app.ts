import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentGrades } from './student-grades/student-grades';

@Component({
  imports: [RouterOutlet,StudentGrades],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('exercise2');
}
