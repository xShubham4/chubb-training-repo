import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature]
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function click(id: string): void {
    fixture.nativeElement.querySelector(`#${id}`).click();
    fixture.detectChanges();
  }

  function displayedText(): string {
    return fixture.nativeElement.querySelector('h2').textContent.trim();
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should have an initial temperature of 24', () => {
    expect(component.temperature()).toBe(24);
  });

  it('should increase to 25', () => {
    component.increase();
    expect(component.temperature()).toBe(25);
  });

  it('should decrease to 23', () => {
    component.decrease();
    expect(component.temperature()).toBe(23);
  });

  it('should reset to 24 after increasing twice', () => {
    component.increase();
    component.increase();
    component.reset();
    expect(component.temperature()).toBe(24);
  });

  it('should not increase above 30', () => {
    component.temperature.set(30);
    component.increase();
    expect(component.temperature()).toBe(30);
  });

  it('should not decrease below 16', () => {
    component.temperature.set(16);
    component.decrease();
    expect(component.temperature()).toBe(16);
  });

  it('should display 25°C after clicking Increase', () => {
    click('increase');
    expect(displayedText()).toBe('25°C');
  });

  it('should display 23°C after clicking Decrease', () => {
    click('decrease');
    expect(displayedText()).toBe('23°C');
  });

  it('should display 24°C after clicking Reset', () => {
    click('increase');
    click('reset');
    expect(displayedText()).toBe('24°C');
  });
});