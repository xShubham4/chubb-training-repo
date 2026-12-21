using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Student
    {
        public int StudentId;
        public string Name;
        public int Marks1, Marks2, Marks3;

        public int CalculateTotal()
        {
            return Marks1 + Marks2 + Marks3;
        }

        public double CalculateAverage()
        {
            return CalculateTotal() / 3.0;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {StudentId}, Name: {Name}");
            Console.WriteLine($"Marks: {Marks1}, {Marks2}, {Marks3}");
            Console.WriteLine($"Total: {CalculateTotal()}, Average: {CalculateAverage():F2}");
        }
    }
}
