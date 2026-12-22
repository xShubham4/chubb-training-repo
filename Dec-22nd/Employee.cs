////using System;
////using System.Collections.Generic;
////using System.Text;

////namespace ConsoleApp2
////{
////    internal class Employee
////    {
////        public int Id;
////        public string Name;
////        public string Department;
////        public decimal Salary;

////        public Employee()
////        {

////        }
////        public Employee(int id, string name,
////                        string department, decimal salary)
////        {
////            Id = id;
////            Name = name;
////            Department = department;
////            Salary = salary;

////            Console.WriteLine("Constructor executed");
////        }
////        public void DisplayDetails()
////        {
////            Console.WriteLine($"ID: {Id}");
////            Console.WriteLine($"Name: {Name}");
////            Console.WriteLine($"Department: {Department}");
////            Console.WriteLine($"Salary: {Salary}");
////        }
////    }
////}

////class Employee
////{
////public int Id { get; set; }

////public string Name { get; set; } = "";

////public decimal Salary { get; set; }

////public void DisplayDetails()
////{
////    Console.WriteLine($"ID: {Id}");
////    Console.WriteLine($"Name: {Name}");
////    Console.WriteLine($"Salary: {Salary}");
////}
////public string Name { get; set; }

////public Employee(string name)
////{
////    Name = name;

////    Console.WriteLine("Employee constructor " + Name);
////}

////}
//class Employee
//{
//    public virtual void Work()
//    {
//        Console.WriteLine("Employee is working");
//    }
//}

//class Developer : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Developer is writing code");
//    }
//}

//class Manager : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Manager is managing the team");
//    }
//}

//class Tester : Employee
//{
//    public override void Work()
//    {
//        Console.WriteLine("Tester is testing the application");
//    }
//}
//class Employee
//{
//    public int Id { get; set; }

//    public string Name { get; set; } = "";
//}
//record Employee(int Id, string Name);

//class Engine
//{
//    public void Start()
//    {
//        Console.WriteLine("Engine started");
//    }

//    public void Stop()
//    {
//        Console.WriteLine("Engine stopped");
//    }
//}

//class Car
//{
//    private Engine engine = new Engine();

//    public void StartCar()
//    {
//        engine.Start();

//        Console.WriteLine("Car started");
//    }

//    public void StopCar()
//    {
//        engine.Stop();

//        Console.WriteLine("Car stopped");
//    }
//}


//class Employee // Breaking SRP Principle
//{
//    public void CalculateSalary()
//    {
//        Console.WriteLine("Calculating salary");
//    }

//    public void SaveToDatabase()
//    {
//        Console.WriteLine("Saving employee to database");
//    }

//    public void SendEmail()
//    {
//        Console.WriteLine("Sending email");
//    }
//}

//class SalaryService
//{
//    public void CalculateSalary()
//    {
//        Console.WriteLine("Calculating salary");
//    }
//}

//class EmployeeRepository
//{
//    public void Save()
//    {
//        Console.WriteLine("Saving employee to database");
//    }

//    // Update, Delete data
//    // execute a sp
//    // execute a function
//}

//class EmailService
//{
//    public void SendEmail()
//    {
//        Console.WriteLine("Sending email");
//    }
//    // Draft Email
//    // Get Email Approval.
//}

//class ReportService
//{
//    public void Generate(string reportType)
//    {
//        if (reportType == "PDF")
//        {
//            Console.WriteLine("Generating PDF report");
//        }
//        else if (reportType == "Excel")
//        {
//            Console.WriteLine("Generating Excel report");
//        }
//        // for adding new functionality you change the code -- breaks the OCP
//        else if (reportType == "CSV")
//        {
//            Console.WriteLine("Generating CSV report");
//        }
//    }
//}
interface IReport
{
    void Generate();
}

class PdfReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating PDF report");
    }
}

class ExcelReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating Excel report");
    }
}

class CsvReport : IReport
{
    public void Generate()
    {
        Console.WriteLine("Generating CSV report");
    }
}