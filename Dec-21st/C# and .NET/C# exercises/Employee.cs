using System;
using System.Collections.Generic;
using System.Reflection.Metadata.Ecma335;
using System.Text;

namespace ConsoleApp1
{
    internal class Employee
    {
        public int ID { get; set; }
        public string Name { get; set; }
        public  string Department { get; set; }
        public int Salary { get; set; }

        public void DisplayDetail()
        {
            Console.WriteLine($"ID: {ID}");
            Console.WriteLine($"Name: {Name}");
            Console.WriteLine($"Department: {Department}");
            Console.WriteLine($"Salary: {Salary}");
        }  

    }
}
