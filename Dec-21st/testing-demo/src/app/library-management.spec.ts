import { TestBed } from '@angular/core/testing';
import { LibraryManagement } from './library-management';

describe('LibraryManagement', () => {
  let service: LibraryManagement;

  beforeEach(() => {
    service = TestBed.inject(LibraryManagement);
  });

  it('should have 50 books initially', () => {
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should have 60 books after adding 10', () => {
    service.addBooks(10);
    expect(service.getAvailableBooks()).toBe(60);
  });

  it('should have 45 books after borrowing 5', () => {
    service.borrowBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should reject borrowing 60 books', () => {
    expect(() => service.borrowBooks(60)).toThrowError('Not enough books available');
    expect(service.getAvailableBooks()).toBe(50);
  });

  it('should have 45 books after borrowing 10 and returning 5', () => {
    service.borrowBooks(10);
    service.returnBooks(5);
    expect(service.getAvailableBooks()).toBe(45);
  });

  it('should return true when 20 books are requested', () => {
    expect(service.isAvailable(20)).toBe(true);
  });

  it('should return false when 100 books are requested', () => {
    expect(service.isAvailable(100)).toBe(false);
  });

  it('should reject adding a negative quantity', () => {
    expect(() => service.addBooks(-5)).toThrowError('Quantity must be a positive whole number');
    expect(service.getAvailableBooks()).toBe(50);
  });
});