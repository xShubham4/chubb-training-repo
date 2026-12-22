using System;

class Employee1
{
    private decimal salary;

    public decimal Salary
    {
        get
        {
            return salary;
        }

        set
        {
            if (value >= 0)
            {
                salary = value;
            }
            else
            {
                Console.WriteLine("Invalid salary");
            }
        }
    }
}
