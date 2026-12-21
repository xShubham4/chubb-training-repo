import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-temperature',
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {
  temperature = signal(24);

  increase(): void {
    if (this.temperature() < 30) {
      this.temperature.update(value => value + 1);
    }
  }

  decrease(): void {
    if (this.temperature() > 16) {
      this.temperature.update(value => value - 1);
    }
  }

  reset(): void {
    this.temperature.set(24);
  }
}