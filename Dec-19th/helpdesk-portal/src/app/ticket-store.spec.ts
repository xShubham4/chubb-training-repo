import { TestBed } from '@angular/core/testing';
import { TicketStore } from './ticket-store';

describe('TicketStore', () => {
  let service: TicketStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TicketStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
