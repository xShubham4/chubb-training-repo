using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Library
    {
        private int availableBooks = 50;
        public int AvailableBooks
        {
            get
            {
                return availableBooks;
            }
        }
        public void addBooks(int quantity)
        {
            if (quantity > 0) availableBooks += quantity;
            else Console.WriteLine("Invalid books");
        }
        public void borrowBooks(int quantity)
        {
            if (quantity > 0 && availableBooks <= quantity) availableBooks -= quantity;
            else Console.WriteLine("Invalid quantity");
        }
    }
}
