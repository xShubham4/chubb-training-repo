//using ConsoleApp2;

////class Program
////{
////    public static void Main(string[] args)
////    {
////Employee emp1 = new Employee(101, "Rahul", "IT", 50000);

////emp1.DisplayDetails();

////Employee emp2 = new Employee(
////    102, "Priya", "HR", 45000
////);

////emp2.DisplayDetails();
////Employee1 emp = new Employee1();
////emp.Salary = 50000;
////Console.WriteLine(emp.Salary);
////emp.Salary = -10000;
////Console.WriteLine(emp.Salary);
////Library library = new Library();

////Console.WriteLine(library.AvailableBooks);

////library.addBooks(10);

////Console.WriteLine(library.AvailableBooks);

////library.borrowBooks(20);

////Console.WriteLine(library.AvailableBooks);

////library.borrowBooks(100);

////Console.WriteLine(library.AvailableBooks);
////Developer dev = new Developer();

////dev.Id = 101;
////dev.Name = "Rahul";
////dev.Salary = 60000;
////dev.ProgrammingLanguage = "C#";

////dev.DisplayDetails();
////dev.WriteCode();

////Console.WriteLine();

////Manager mgr = new Manager();

////mgr.Id = 102;
////mgr.Name = "Priya";
////mgr.Salary = 90000;
////mgr.TeamSize = 10;

////mgr.DisplayDetails();
////mgr.ManageTeam();
////Developer dev = new Developer("Shubham");
////Console.WriteLine(dev.Name);
////Calculator calc = new Calculator();

////Console.WriteLine(calc.Add(10, 20));

////Console.WriteLine(calc.Add(10, 20, 30));

////Console.WriteLine(calc.Add(10.5, 20.5));

////Console.WriteLine(calc.Sub(50, 20));
////Console.WriteLine(calc.Sub(100, 20, 30));
////Console.WriteLine(calc.Sub(20.5, 10.5));

////Console.WriteLine(calc.Mul(10, 20));
////Console.WriteLine(calc.Mul(2, 3, 4));
////Console.WriteLine(calc.Mul(2.5, 4.0));

////Console.WriteLine(calc.Div(20, 4));
////Console.WriteLine(calc.Div(100, 5, 2));
////Console.WriteLine(calc.Div(25.0, 2.0));
////    }
////}
//interface INotification
//{
//    void Send(string message); // gmaps(lat,long)
//}

//class EmailNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"Email sent: {message}");
//    }
//}

//class SmsNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"SMS sent: {message}");
//    }
//}

//class WhatsAppNotification : INotification
//{
//    public void Send(string message)
//    {
//        Console.WriteLine($"WhatsApp sent: {message}");
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        //Employee emp1 = new Developer();
//        //Employee emp2 = new Manager();
//        //Employee emp3 = new Tester();

//        //emp1.Work();
//        //emp2.Work();
//        //emp3.Work();
//        //Report report1 = new PdfReport();
//        //report1.Title = "Employee Report";

//        //report1.DisplayTitle();
//        //report1.Generate();

//        //Report report2 = new ExcelReport();
//        //report2.Title = "Attendance Report";

//        //report2.DisplayTitle();
//        //report2.Generate();

//        //Report report3 = new CsvReport();
//        //report3.Title = "Inventory Report";

//        //report3.DisplayTitle();
//        //report3.Generate();
//        INotification notification;

//        notification = new EmailNotification();
//        notification.Send("Welcome to the application");

//        notification = new SmsNotification();
//        notification.Send("Welcome to the application");

//        notification = new WhatsAppNotification();
//        notification.Send("Welcome to the application");
//    }
//}
//using System;

//namespace ConsoleApp2
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            Console.WriteLine("--- Exercise 1: Patients ---");
//            Patient patient1 = new Patient(1, "Rahul", 30, 5, 2000);
//            Patient patient2 = new Patient(2, "Priya", 45, 3, 2500);
//            Patient patient3 = new Patient();
//            patient3.PatientId = 3;
//            patient3.Name = "Amit";
//            patient3.Age = 150;   // invalid
//            patient3.Age = 60;
//            patient3.NumberOfDays = 7;
//            patient3.ChargePerDay = 1500;

//            patient1.DisplayDetails();
//            patient2.DisplayDetails();
//            patient3.DisplayDetails();

//            Console.WriteLine("\n--- Exercise 2: Inventory ---");
//            Inventory inventory = new Inventory();
//            inventory.ItemId = 101;
//            inventory.ItemName = "Keyboard";

//            inventory.AddStock(50);
//            inventory.RemoveStock(20);
//            inventory.DisplayStock();
//            inventory.AddStock(-5);      // invalid
//            inventory.RemoveStock(0);    // invalid
//            inventory.RemoveStock(100);  // more than available
//            inventory.DisplayStock();

//            Console.WriteLine("\n--- Exercise 3: Vehicles ---");
//            Vehicle[] vehicles =
//            {
//                new Car("OD02AB1234", "Honda", "City", 4),
//                new Bike("OD02CD5678", "Yamaha", "FZ", 150),
//                new Bus("OD02EF9012", "Tata", "Starbus", 40)
//            };

//            foreach (Vehicle vehicle in vehicles)
//            {
//                vehicle.Start();
//            }

//            Console.WriteLine("\n--- Exercise 4: Shapes ---");
//            // Shape shape = new Shape();  // Uncomment to see error CS0144
//            Shape[] shapes =
//            {
//                new Rectangle(10, 5),
//                new Circle(7),
//                new Square(4)
//            };

//            foreach (Shape shape in shapes)
//            {
//                Console.WriteLine($"{shape.GetType().Name}: Area = {shape.CalculateArea():F2}, " +
//                                  $"Perimeter = {shape.CalculatePerimeter():F2}");
//            }

//            Console.WriteLine("\n--- Exercise 5: File Storage ---");
//            FileManager fileManager = new FileManager();
//            IFileStorage[] storages =
//            {
//                new LocalFileStorage(),
//                new AzureFileStorage(),
//                new AwsFileStorage()
//            };
//            string[] fileNames = { "notes.txt", "photo.png" };

//            foreach (IFileStorage storage in storages)
//            {
//                fileManager.Upload(storage, "report.pdf");
//                fileManager.Upload(storage, fileNames);
//                storage.Delete("report.pdf");
//            }
//        }
//    }
////}
//using System;
//namespace ConsoleApp2
//{

//class Program
//{
//    public static void Main(string[] args)
//    {
//            Employee emp1 = new Employee(101, "Rahul");

//            Employee emp2 = new Employee(101, "Rahul");

//            Console.WriteLine(emp1 == emp2); // True -- Value

//            //Console.WriteLine(emp1 == emp2); // False -- Reference
//    }
//}
//}
//class Program
//{
//    public static void Main(string[] args)
//    {
//        Car car = new Car();

//        car.StartCar();

//        car.StopCar();
//    }
//}
//}
//class Program
//{
//    public static void Main(string[] args)
//    {
//        ReportService service = new ReportService();

//        service.GenerateReport(new PdfReport());

//        service.GenerateReport(new ExcelReport());

//        // New addition
//        service.GenerateReport(new CsvReport());

//    }
//}
//using System;
//using System.Collections;

//namespace ConsoleApp2
//{
//    class Program
//    {
//        public static void Main(string[] args)
//        {
//            ArrayList items = new ArrayList();

//            items.Add(100);
//            items.Add(200);
//            items.Add("Rahul");

//            // Unboxing
//            int first = (int)items[0]!;
//            int second = (int)items[1]!;

//            // Reference type casting
//            string name = (string)items[2]!;

//            Console.WriteLine(first + second);
//            Console.WriteLine(name);
//        }
//    }
//}
//using System;
//using System.Collections.Generic;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        List<int> numbers = new List<int>()
//        {
//            10, 20, 30, 40, 50
//        };

//        // Add
//        numbers.Add(60);

//        // Add multiple values
//        numbers.AddRange(new int[] { 70, 80 });

//        // Insert at index 2
//        numbers.Insert(2, 25);

//        // Access an element
//        Console.WriteLine(numbers[0]);

//        // Update an element
//        numbers[0] = 100;

//        // Remove by value
//        numbers.Remove(30);

//        // Remove by index
//        numbers.RemoveAt(1);

//        // Check if a value exists
//        Console.WriteLine(numbers.Contains(40));

//        // Find index
//        Console.WriteLine(numbers.IndexOf(40));

//        // Count
//        Console.WriteLine("Count:");
//        Console.WriteLine(numbers.Count);

//        // Capacity
//        Console.WriteLine(numbers.Capacity);

//        // Sort
//        numbers.Sort();

//        // Reverse
//        numbers.Reverse();

//        // Display all values
//        foreach (int number in numbers)
//        {
//            Console.WriteLine(number);
//        }

//        for (int i = 2; i < numbers.Count; i++)
//        {

//        }

//        // Clear the list
//        numbers.Clear();
//    }
//}
using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        Dictionary<int, string> employees = new Dictionary<int, string>();

        // 1. Add elements
        employees.Add(101, "Rahul");
        employees.Add(102, "Priya");
        employees.Add(103, "Arjun");
        employees.Add(104, "Sneha");

        // 2. Access by key
        Console.WriteLine(employees[102]);

        // 3. Update a value
        employees[102] = "Anjali";

        // 4. Remove an element
        employees.Remove(103);

        // 5. Check if a key exists
        Console.WriteLine(employees.ContainsKey(101));

        // 6. Check if a value exists
        Console.WriteLine(employees.ContainsValue("Rahul"));

        // 7. Add without throwing a duplicate key exception
        bool added = employees.TryAdd(101, "Kiran");
        Console.WriteLine("Added: " + added);

        // 8. Safely retrieve a value
        if (employees.TryGetValue(999, out string? name))
        {
            Console.WriteLine(name);
        }
        else
        {
            Console.WriteLine("Employee not found");
        }

        // 9. Display all keys
        foreach (int key in employees.Keys)
        {
            Console.WriteLine(key);
        }

        // 10. Display all values
        foreach (string value in employees.Values)
        {
            Console.WriteLine(value);
        }

        // 11. Display all key-value pairs
        foreach (var emp in employees)
        {
            Console.WriteLine($"{emp.Key} - {emp.Value}");
        }

        // 12. Count elements
        Console.WriteLine(employees.Count);

        // 13. Clear all elements
        employees.Clear();

        Console.WriteLine(employees.Count);
    }
}