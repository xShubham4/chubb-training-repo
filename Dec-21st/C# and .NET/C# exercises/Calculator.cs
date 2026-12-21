using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Calculator
    {
        public void Add(int a, int b)
        {
            Console.WriteLine("Add: " + (a + b));
        }

        public void Sub(int a, int b)
        {
            Console.WriteLine("Sub: " + (a - b));
        }

        public void Mul(int a, int b)
        {
            Console.WriteLine("Mul: " + (a * b));
        }

        public void Div(int a, int b)
        {
            if (b == 0)
            {
                Console.WriteLine("Cannot divide by zero");
                return;
            }
            Console.WriteLine("Div: " + (double)a / b);
        }
    }
}
