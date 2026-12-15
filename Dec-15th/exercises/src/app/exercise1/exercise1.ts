import { Component, signal } from '@angular/core';
import { of, map } from 'rxjs';

@Component({
  selector: 'app-exercise1',
  imports: [],
  templateUrl: './exercise1.html',
  styleUrl: './exercise1.css'
})
export class Exercise1 {

  results = signal<number[]>([]);

  startObservable() {

    this.results.set([]);

    of(2, 4, 6, 8, 10).pipe(

      map(value => value * value)

    ).subscribe({

      next: square => {
        console.log('Square:', square);
        this.results.update(list => [...list, square]);
      },

      complete: () => console.log('Completed')

    });

  }

}