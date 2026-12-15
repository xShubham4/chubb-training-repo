import { Component, signal } from '@angular/core';
import { from, filter } from 'rxjs';

@Component({
  selector: 'app-exercise2',
  imports: [],
  templateUrl: './exercise2.html',
  styleUrl: './exercise2.css'
})
export class Exercise2 {

  results = signal<number[]>([]);

  startObservable() {

    this.results.set([]);

    let salaries = [30000, 55000, 48000, 72000, 50000, 90000];

    from(salaries).pipe(

      filter(salary => salary > 50000)

    ).subscribe({

      next: salary => {
        console.log('Salary:', salary);
        this.results.update(list => [...list, salary]);
      },

      complete: () => console.log('Completed')

    });

  }

}