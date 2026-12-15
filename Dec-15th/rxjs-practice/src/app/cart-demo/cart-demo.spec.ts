import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartDemo } from './cart-demo';

describe('CartDemo', () => {
  let component: CartDemo;
  let fixture: ComponentFixture<CartDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(CartDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
