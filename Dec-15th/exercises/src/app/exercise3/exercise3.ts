import { Component, OnDestroy, signal } from '@angular/core';
import { interval, take, Subscription } from 'rxjs';

@Component({
  selector: 'app-exercise3',
  imports: [],
  templateUrl: './exercise3.html',
  styleUrl: './exercise3.css'
})
export class Exercise3 implements OnDestroy {

  results = signal<number[]>([]);

  subscription?: Subscription;

  startObservable() {

    this.subscription?.unsubscribe();
    this.results.set([]);

    this.subscription = interval(1000).pipe(

      take(10)

    ).subscribe({

      next: value => {
        console.log('Number:', value);
        this.results.update(list => [...list, value]);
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