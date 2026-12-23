using System;
using System.Collections.Generic;

class Ticket
{
    public int TicketId { get; set; }
    public string Description { get; set; }
    public string Status { get; set; }

    public Ticket(int ticketId, string description)
    {
        TicketId = ticketId;
        Description = description;
        Status = "Pending";
    }

    public override string ToString()
    {
        return $"{TicketId} | {Description} | {Status}";
    }
}

class SupportSystem
{
    private Queue<Ticket> pendingTickets = new Queue<Ticket>();
    private Stack<Ticket> resolvedTickets = new Stack<Ticket>();
    private HashSet<int> ticketIds = new HashSet<int>();

    public void AddTicket(Ticket newTicket)
    {
        if (!ticketIds.Add(newTicket.TicketId))
        {
            Console.WriteLine($"Cannot add: ticket {newTicket.TicketId} already exists.");
            return;
        }
        pendingTickets.Enqueue(newTicket);
        Console.WriteLine($"Added: {newTicket}");
    }

    public void ProcessNextTicket()
    {
        if (pendingTickets.Count == 0)
        {
            Console.WriteLine("No pending tickets to process.");
            return;
        }
        Ticket ticket = pendingTickets.Dequeue();
        ticket.Status = "Resolved";
        resolvedTickets.Push(ticket);
        Console.WriteLine($"Processed: {ticket}");
    }

    public void DisplayPendingTickets()
    {
        if (pendingTickets.Count == 0)
        {
            Console.WriteLine("No pending tickets.");
            return;
        }
        foreach (Ticket ticket in pendingTickets)
        {
            Console.WriteLine(ticket);
        }
    }

    public void DisplayLastResolved()
    {
        if (resolvedTickets.Count == 0)
            Console.WriteLine("No resolved tickets.");
        else
            Console.WriteLine($"Most recently resolved: {resolvedTickets.Peek()}");
    }

    public void ReopenLastResolved()
    {
        if (resolvedTickets.Count == 0)
        {
            Console.WriteLine("No resolved tickets to reopen.");
            return;
        }
        Ticket ticket = resolvedTickets.Pop();
        ticket.Status = "Pending";
        pendingTickets.Enqueue(ticket);
        Console.WriteLine($"Reopened: {ticket}");
    }

    public void DisplayCounts()
    {
        Console.WriteLine($"Pending: {pendingTickets.Count}, Resolved: {resolvedTickets.Count}");
    }
}