import { Component, signal } from '@angular/core';
import { CricketScore } from './cricket-score/cricket-score';

@Component({
  selector: 'app-root',
  imports: [CricketScore],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}