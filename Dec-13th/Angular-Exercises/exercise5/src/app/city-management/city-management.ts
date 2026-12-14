import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city-management',
  styleUrl: './city-management.css',
  templateUrl: './city-management.html',
})
export class CityManagement {
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

  showCities = true;

  deleteCity(cityIndex: number): void {
    this.cities.splice(cityIndex, 1);
  }

  clearAll(): void {
    this.cities = [];
  }

  toggleCities(): void {
    this.showCities = !this.showCities;
  }
}
