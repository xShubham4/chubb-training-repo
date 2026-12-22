using System;

namespace ConsoleApp2
{
    class Patient
    {
        private int age;

        public int PatientId { get; set; }
        public string Name { get; set; } = "";
        public int NumberOfDays { get; set; }
        public decimal ChargePerDay { get; set; }

        public int Age
        {
            get { return age; }
            set
            {
                if (value >= 0 && value <= 120)
                {
                    age = value;
                }
                else
                {
                    Console.WriteLine("Invalid age. It must be between 0 and 120.");
                }
            }
        }

        public Patient()
        {
        }

        public Patient(int patientId, string name, int age, int numberOfDays, decimal chargePerDay)
        {
            PatientId = patientId;
            Name = name;
            Age = age;
            NumberOfDays = numberOfDays;
            ChargePerDay = chargePerDay;
        }

        public decimal CalculateBill()
        {
            return NumberOfDays * ChargePerDay;
        }

        public void DisplayDetails()
        {
            Console.WriteLine($"ID: {PatientId}, Name: {Name}, Age: {Age}, Days: {NumberOfDays}, " +
                              $"Charge/Day: {ChargePerDay}, Bill: {CalculateBill()}");
        }
    }
}