import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-day-of-week',
  styleUrl: './day-of-week.css',
  templateUrl: './day-of-week.html',
})
export class DayOfWeek {
  day = 1;
  dayNumbers = [1, 2, 3, 4, 5, 6, 7];
  setDay(selectedDay: number): void {
    this.day = selectedDay;
  }
}
