import { Component, OnDestroy, signal } from '@angular/core';
import { interval, map, take, Subscription } from 'rxjs';

@Component({
  selector: 'app-exercise4',
  imports: [],
  templateUrl: './exercise4.html',
  styleUrl: './exercise4.css'
})
export class Exercise4 implements OnDestroy {

  results = signal<number[]>([]);

  subscription?: Subscription;

  startObservable() {

    this.subscription?.unsubscribe();
    this.results.set([]);

    this.subscription = interval(1000).pipe(

      map(value => (value + 1) * 5),

      take(10)

    ).subscribe({

      next: multiple => {
        console.log('Multiple of 5:', multiple);
        this.results.update(list => [...list, multiple]);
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