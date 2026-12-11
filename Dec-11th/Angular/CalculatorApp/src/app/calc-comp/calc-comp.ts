import { Component, inject } from '@angular/core';
import { CalcService } from '../calc-service';
@Component({
  imports: [],
  selector: 'app-calc-comp',
  styleUrl: './calc-comp.css',
  templateUrl: './calc-comp.html',
})
export class CalcComp {
  calcService = inject(CalcService);
  a=10;
  b=5;
  result=0;
  add() {
    this.result = this.calcService.add(this.a, this.b);
  }
  subtract() {
    this.result = this.calcService.subtract(this.a, this.b);
  }
  multiply() {
    this.result = this.calcService.multiply(this.a, this.b);
  }
  divide() {
    this.result = this.calcService.divide(this.a, this.b);
  }
}
