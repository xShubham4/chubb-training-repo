import { Component, OnDestroy, signal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-cart-demo',
  imports: [],
  templateUrl: './cart-demo.html',
  styleUrl: './cart-demo.css'
})
export class CartDemo implements OnDestroy {

  cartCount$ = new BehaviorSubject<number>(0);

  subscriber1?: Subscription;
  subscriber2?: Subscription;

  subscriber1Value = signal<number | null>(null);
  subscriber2Value = signal<number | null>(null);

  consoleLines = signal<string[]>([]);

  addProduct() {
    this.cartCount$.next(this.cartCount$.getValue() + 1);
  }

  removeProduct() {
    if (this.cartCount$.getValue() === 0) {
      return;
    }
    this.cartCount$.next(this.cartCount$.getValue() - 1);
  }

  toggleSubscriber1() {

    if (this.subscriber1) {
      this.subscriber1.unsubscribe();
      this.subscriber1 = undefined;
      this.subscriber1Value.set(null);
      this.addLine('Subscriber 1 unsubscribed');
      return;
    }

    this.subscriber1 = this.cartCount$.subscribe(value => {
      this.subscriber1Value.set(value);
      this.addLine(`Subscriber 1 received: ${value}`);
    });

  }

  toggleSubscriber2() {

    if (this.subscriber2) {
      this.subscriber2.unsubscribe();
      this.subscriber2 = undefined;
      this.subscriber2Value.set(null);
      this.addLine('Subscriber 2 unsubscribed');
      return;
    }

    this.subscriber2 = this.cartCount$.subscribe(value => {
      this.subscriber2Value.set(value);
      this.addLine(`Subscriber 2 received: ${value}`);
    });

  }

  resetDemo() {

    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();
    this.subscriber1 = undefined;
    this.subscriber2 = undefined;

    this.subscriber1Value.set(null);
    this.subscriber2Value.set(null);

    this.cartCount$.next(0);
    this.consoleLines.set([]);

  }

  ngOnDestroy() {
    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();
    this.cartCount$.complete();
  }

  private addLine(line: string) {
    console.log(line);
    this.consoleLines.update(lines => [...lines, line]);
  }

}