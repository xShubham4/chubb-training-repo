using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Rectangle
    {
        public double Length;
        public double Width;

        public double CalculateArea()
        {
            return Length * Width;
        }

        public double CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"Length: {Length}, Width: {Width}");
            Console.WriteLine($"Area: {CalculateArea()}, Perimeter: {CalculatePerimeter()}");
        }
    }
}
