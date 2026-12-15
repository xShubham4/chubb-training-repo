import { Component, OnDestroy, signal } from '@angular/core';
import { interval, filter, map, take, Subscription } from 'rxjs';

@Component({
  selector: 'app-exercise5',
  imports: [],
  templateUrl: './exercise5.html',
  styleUrl: './exercise5.css'
})
export class Exercise5 implements OnDestroy {

  results = signal<number[]>([]);

  subscription?: Subscription;

  startObservable() {

    this.subscription?.unsubscribe();
    this.results.set([]);

    this.subscription = interval(1000).pipe(

      filter(value => value % 2 === 0),

      map(value => value * value),

      take(5)

    ).subscribe({

      next: square => {
        console.log('Square of even number:', square);
        this.results.update(list => [...list, square]);
      },

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {
    this.subscription?.unsubscribe();
  }

  ngOnDestroy() {
    this.stopObservable();
  }

}