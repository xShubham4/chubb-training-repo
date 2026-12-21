using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class HotelRoom
    {
        public int RoomNumber;
        public string RoomType;
        public decimal PricePerNight;
        public bool IsOccupied;

        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
            }
        }

        public void CheckOut()
        {
            IsOccupied = false;
        }

        public decimal CalculateBill(int nights)
        {
            return nights > 0 ? PricePerNight * nights : 0;
        }

        public void DisplayDetails(int nights = 0)
        {
            Console.WriteLine($"Room {RoomNumber}, {RoomType}, Price: {PricePerNight}, Occupied: {IsOccupied}");

            if (nights > 0)
            {
                Console.WriteLine($"Bill for {nights} nights: {CalculateBill(nights)}");
            }
        }
    }
}
