//using System;
//using System.Collections.Generic;

//class Employee
//{
//    public int Id { get; set; }
//    public string Name { get; set; }
//    public string Designation { get; set; }

//    public Employee(int id, string name, string designation)
//    {
//        Id = id;
//        Name = name;
//        Designation = designation;
//    }

//    public override string ToString()
//    {
//        return $"{Id} | {Name} | {Designation}";
//    }
//}

//class DepartmentManager
//{
//    private Dictionary<string, List<Employee>> departments = new Dictionary<string, List<Employee>>();

//    private Employee FindInDepartment(string departmentName, int employeeId)
//    {
//        foreach (Employee employee in departments[departmentName])
//        {
//            if (employee.Id == employeeId)
//                return employee;
//        }
//        return null;
//    }

//    private string FindDepartmentOf(int employeeId)
//    {
//        foreach (string departmentName in departments.Keys)
//        {
//            if (FindInDepartment(departmentName, employeeId) != null)
//                return departmentName;
//        }
//        return null;
//    }

//    public void AddDepartment(string departmentName)
//    {
//        if (departments.ContainsKey(departmentName))
//        {
//            Console.WriteLine($"Department {departmentName} already exists.");
//            return;
//        }
//        departments.Add(departmentName, new List<Employee>());
//        Console.WriteLine($"Added department: {departmentName}");
//    }

//    public void AddEmployee(string departmentName, Employee newEmployee)
//    {
//        if (!departments.ContainsKey(departmentName))
//        {
//            Console.WriteLine($"Department {departmentName} not found.");
//            return;
//        }
//        if (FindDepartmentOf(newEmployee.Id) != null)
//        {
//            Console.WriteLine($"Cannot add: ID {newEmployee.Id} already exists.");
//            return;
//        }
//        departments[departmentName].Add(newEmployee);
//        Console.WriteLine($"Added to {departmentName}: {newEmployee}");
//    }

//    public void SearchEmployee(int employeeId)
//    {
//        string departmentName = FindDepartmentOf(employeeId);
//        if (departmentName == null)
//            Console.WriteLine($"Employee {employeeId} not found.");
//        else
//            Console.WriteLine($"Found in {departmentName}: {FindInDepartment(departmentName, employeeId)}");
//    }

//    public void TransferEmployee(int employeeId, string fromDepartment, string toDepartment)
//    {
//        if (!departments.ContainsKey(fromDepartment) || !departments.ContainsKey(toDepartment))
//        {
//            Console.WriteLine("Cannot transfer: department not found.");
//            return;
//        }
//        Employee employee = FindInDepartment(fromDepartment, employeeId);
//        if (employee == null)
//        {
//            Console.WriteLine($"Employee {employeeId} is not in {fromDepartment}.");
//            return;
//        }
//        departments[fromDepartment].Remove(employee);
//        departments[toDepartment].Add(employee);
//        Console.WriteLine($"Transferred {employee.Name} from {fromDepartment} to {toDepartment}.");
//    }

//    public void DisplayEmployeeCounts()
//    {
//        foreach (KeyValuePair<string, List<Employee>> department in departments)
//        {
//            Console.WriteLine($"{department.Key}: {department.Value.Count}");
//        }
//    }

//    public void DisplayLargestDepartment()
//    {
//        if (departments.Count == 0)
//        {
//            Console.WriteLine("No departments.");
//            return;
//        }
//        int highestCount = 0;
//        foreach (List<Employee> employees in departments.Values)
//        {
//            if (employees.Count > highestCount)
//                highestCount = employees.Count;
//        }
//        foreach (KeyValuePair<string, List<Employee>> department in departments)
//        {
//            if (department.Value.Count == highestCount)
//                Console.WriteLine($"Highest count: {department.Key} ({highestCount})");
//        }
//    }

//    public void DisplayTotalEmployees()
//    {
//        int totalCount = 0;
//        foreach (List<Employee> employees in departments.Values)
//        {
//            totalCount += employees.Count;
//        }
//        Console.WriteLine($"Total employees: {totalCount}");
//    }
//}