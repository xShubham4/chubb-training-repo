using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Book
    {
        public int BookId;
        public string Title;
        public string Author;
        public bool IsAvailable = true;

        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
            }
        }

        public void ReturnBook()
        {
            IsAvailable = true;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"{BookId}, {Title} by {Author}, Available: {IsAvailable}");
        }
    }
}
