import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-cricket-score',
  imports: [],
  templateUrl: './cricket-score.html',
  styleUrl: './cricket-score.css'
})
export class CricketScore implements OnDestroy {

  score$ = new BehaviorSubject<number>(0);

  totalRuns = signal(0);

  subscriber1?: Subscription;
  subscriber2?: Subscription;

  subscriber1Value = signal<number | null>(null);
  subscriber2Value = signal<number | null>(null);

  addRuns(runs: number) {
    this.updateScore(this.score$.getValue() + runs);
  }

  resetScore() {
    this.updateScore(0);
  }

  toggleSubscriber1() {

    if (this.subscriber1) {
      this.subscriber1.unsubscribe();
      this.subscriber1 = undefined;
      this.subscriber1Value.set(null);
      console.log('Subscriber 1 unsubscribed');
      return;
    }

    this.subscriber1 = this.score$.subscribe(score => {
      this.subscriber1Value.set(score);
      console.log('Subscriber 1 received:', score);
    });

  }

  toggleSubscriber2() {

    if (this.subscriber2) {
      this.subscriber2.unsubscribe();
      this.subscriber2 = undefined;
      this.subscriber2Value.set(null);
      console.log('Subscriber 2 unsubscribed');
      return;
    }

    this.subscriber2 = this.score$.subscribe(score => {
      this.subscriber2Value.set(score);
      console.log('Subscriber 2 received:', score);
    });

  }

  ngOnDestroy() {
    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();
    this.score$.complete();
  }

  private updateScore(newScore: number) {
    this.score$.next(newScore);
    this.totalRuns.set(newScore);
  }

}