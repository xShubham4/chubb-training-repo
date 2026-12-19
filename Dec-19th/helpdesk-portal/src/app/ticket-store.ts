import { Injectable, signal } from '@angular/core';

export const NORMAL_USER = 'averyp';

export type Priority = 'High' | 'Medium' | 'Low';
export type Status = 'Open' | 'Resolved';

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: Priority;
  status: Status;
  owner: string;
}

@Injectable({
  providedIn: 'root'
})
export class TicketStore {

  tickets = signal<Ticket[]>([
    { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved', owner: NORMAL_USER },
    { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Open', owner: 'someone-else' },
    { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved', owner: NORMAL_USER },
    { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open', owner: NORMAL_USER },
    { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved', owner: 'someone-else' },
    { id: 106, issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open', owner: NORMAL_USER },
    { id: 107, issue: 'Monitor flickering', department: 'IT', priority: 'Medium', status: 'Open', owner: NORMAL_USER },
    { id: 108, issue: 'Access to shared drive', department: 'Finance', priority: 'High', status: 'Open', owner: 'someone-else' },
    { id: 109, issue: 'Keyboard keys stuck', department: 'IT', priority: 'Low', status: 'Resolved', owner: NORMAL_USER },
    { id: 110, issue: 'Wi-Fi keeps disconnecting', department: 'IT', priority: 'High', status: 'Open', owner: 'someone-else' },
    { id: 111, issue: 'Payroll portal login error', department: 'HR', priority: 'High', status: 'Open', owner: NORMAL_USER },
    { id: 112, issue: 'New employee account setup', department: 'HR', priority: 'Medium', status: 'Resolved', owner: 'someone-else' }
  ]);

  findTicket(ticketId: number): Ticket | undefined {
    return this.tickets().find(ticket => ticket.id === ticketId);
  }

  resolveTicket(ticketId: number) {
    this.tickets.update(ticketList =>
      ticketList.map((ticket): Ticket =>
        ticket.id === ticketId ? { ...ticket, status: 'Resolved' } : ticket
      )
    );
  }

}