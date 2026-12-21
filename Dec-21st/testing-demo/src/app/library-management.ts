import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LibraryManagement {
  private availableBooks = 50;

  getAvailableBooks(): number {
    return this.availableBooks;
  }

  addBooks(quantity: number): void {
    this.validateQuantity(quantity);
    this.availableBooks += quantity;
  }

  borrowBooks(quantity: number): void {
    this.validateQuantity(quantity);
    if (!this.isAvailable(quantity)) {
      throw new Error('Not enough books available');
    }
    this.availableBooks -= quantity;
  }

  returnBooks(quantity: number): void {
    this.validateQuantity(quantity);
    this.availableBooks += quantity;
  }

  isAvailable(quantity: number): boolean {
    return quantity <= this.availableBooks;
  }

  private validateQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive whole number');
    }
  }
}