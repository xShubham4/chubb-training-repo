import { Component, signal, computed, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo implements OnDestroy {

  readonly startingSeconds = 10;

  secondsLeft = signal(this.startingSeconds);
  statusMessage = signal('Ready to start');

  subscription?: Subscription;

  displayTime = computed(() => {
    const totalSeconds = this.secondsLeft();
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  startTimer() {

    this.subscription?.unsubscribe();

    if (this.secondsLeft() === 0) {
      this.secondsLeft.set(this.startingSeconds);
    }

    this.statusMessage.set('Running...');

    this.subscription = interval(1000).subscribe(() => {

      this.secondsLeft.set(this.secondsLeft() - 1);

      if (this.secondsLeft() === 0) {
        this.subscription?.unsubscribe();
        this.statusMessage.set("Time's up!");
      }

    });

  }

  stopTimer() {

    this.subscription?.unsubscribe();

    if (this.secondsLeft() > 0) {
      this.statusMessage.set('Stopped');
    }

  }

  resetTimer() {

    this.subscription?.unsubscribe();

    this.secondsLeft.set(this.startingSeconds);
    this.statusMessage.set('Ready to start');

  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

}