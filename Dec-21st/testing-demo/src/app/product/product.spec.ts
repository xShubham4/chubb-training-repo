import { TestBed } from '@angular/core/testing';
import { Discount } from '../discount';
import { Product } from './product';

describe('Product', () => {
  let mockDiscount = 0;

  const discountMock = {
    getDiscountPercentage: () => mockDiscount
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [{ provide: Discount, useValue: discountMock }]
    }).compileComponents();
  });

  function checkFinalPrice(discount: number, expectedPrice: number, expectedText: string): void {
    mockDiscount = discount;

    const fixture = TestBed.createComponent(Product);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();

    expect(fixture.componentInstance.finalPrice()).toBe(expectedPrice);
    expect(fixture.nativeElement.querySelector('p').textContent).toContain(expectedText);
  }

  it('should apply a 10% discount', () => checkFinalPrice(10, 1800, '₹1,800'));
  it('should apply a 25% discount', () => checkFinalPrice(25, 1500, '₹1,500'));
  it('should apply a 0% discount', () => checkFinalPrice(0, 2000, '₹2,000'));
  it('should apply a 50% discount', () => checkFinalPrice(50, 1000, '₹1,000'));
  it('should apply a 100% discount', () => checkFinalPrice(100, 0, '₹0'));
});