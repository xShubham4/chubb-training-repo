using System;

namespace ConsoleApp2
{
    class Inventory
    {
        private int availableQuantity;

        public int ItemId { get; set; }
        public string ItemName { get; set; } = "";

        public int AvailableQuantity
        {
            get { return availableQuantity; }
        }

        public void AddStock(int quantity)
        {
            if (quantity > 0)
            {
                availableQuantity += quantity;
            }
            else
            {
                Console.WriteLine("Invalid quantity");
            }
        }

        public void RemoveStock(int quantity)
        {
            if (quantity <= 0)
            {
                Console.WriteLine("Invalid quantity");
            }
            else if (quantity > availableQuantity)
            {
                Console.WriteLine("Insufficient stock");
            }
            else
            {
                availableQuantity -= quantity;
            }
        }

        public void DisplayStock()
        {
            Console.WriteLine($"Item ID: {ItemId}, Name: {ItemName}, Quantity: {AvailableQuantity}");
        }
    }
}