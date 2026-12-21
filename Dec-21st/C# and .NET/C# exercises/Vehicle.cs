using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle
    {
        public string RegistrationNumber;
        public string Brand;
        public string Model;
        public int Speed;

        public void Accelerate(int value)
        {
            if (value > 0)
            {
                Speed += value;
            }
        }

        public void Brake(int value)
        {
            if (value > 0)
            {
                Speed = Math.Max(0, Speed - value);
            }
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"{RegistrationNumber}, {Brand} {Model}, Speed: {Speed}");
        }
    }
}
