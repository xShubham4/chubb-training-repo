using ConsoleApp1;

public class Program
{
    public static void Main()
    {
        //Employee emp=new Employee();
        //emp.ID = 10000;
        //emp.Salary = 50000;
        //emp.Department = "IT";
        //emp.Name = "Shubham";
        //emp.DisplayDetail();

        //Calculator calc = new Calculator();
        //calc.Add(10, 20);
        //calc.Sub(10, 20);
        //calc.Mul(10, 20);
        //calc.Div(10, 20);
        Console.WriteLine("--- Students ---");
        Student student1 = new Student { StudentId = 1, Name = "Amit", Marks1 = 80, Marks2 = 75, Marks3 = 90 };
        Student student2 = new Student { StudentId = 2, Name = "Riya", Marks1 = 88, Marks2 = 92, Marks3 = 85 };
        student1.DisplayDetails();
        student2.DisplayDetails();

        Console.WriteLine("\n--- Rectangles ---");
        Rectangle rectangle1 = new Rectangle { Length = 10, Width = 5 };
        Rectangle rectangle2 = new Rectangle { Length = 7, Width = 3 };
        rectangle1.DisplayDetails();
        rectangle2.DisplayDetails();

        Console.WriteLine("\n--- Vehicles ---");
        Vehicle car = new Vehicle { RegistrationNumber = "OD02AB1234", Brand = "Honda", Model = "City", Speed = 40 };
        Vehicle bike = new Vehicle { RegistrationNumber = "OD02CD5678", Brand = "Yamaha", Model = "FZ", Speed = 30 };
        car.Accelerate(20);
        car.Brake(10);
        bike.Accelerate(15);
        bike.Brake(100);
        car.DisplayDetails();
        bike.DisplayDetails();

        Console.WriteLine("\n--- Books ---");
        Book book1 = new Book { BookId = 1, Title = "Clean Code", Author = "Robert Martin" };
        Book book2 = new Book { BookId = 2, Title = "C# in Depth", Author = "Jon Skeet" };
        Book book3 = new Book { BookId = 3, Title = "The Pragmatic Programmer", Author = "Andrew Hunt" };
        book1.BorrowBook();
        book2.BorrowBook();
        book1.DisplayDetails();
        book2.DisplayDetails();
        book3.DisplayDetails();
        book1.ReturnBook();
        Console.WriteLine("After returning:");
        book1.DisplayDetails();

        Console.WriteLine("\n--- Hotel Rooms ---");
        HotelRoom room1 = new HotelRoom { RoomNumber = 101, RoomType = "Single", PricePerNight = 1500 };
        HotelRoom room2 = new HotelRoom { RoomNumber = 202, RoomType = "Double", PricePerNight = 2500 };
        room1.CheckIn();
        room2.CheckIn();
        room1.DisplayDetails(3);
        room2.DisplayDetails(2);
        room1.CheckOut();
        Console.WriteLine("After check-out:");
        room1.DisplayDetails();
    }
}

