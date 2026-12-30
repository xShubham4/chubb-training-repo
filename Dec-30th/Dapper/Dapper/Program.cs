using System;
using System.Data;
using System.Threading.Tasks;
using Dapper;
using Microsoft.Data.SqlClient;

class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Category { get; set; } = "";
    public int AvailableCopies { get; set; }
}

class Program
{
    public static async Task Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

        using SqlConnection connection = new SqlConnection(connectionString);

        connection.Open();

        // 1. OBJECT MAPPING

        var books = connection.Query<Book>("SELECT * FROM Books");

        Console.WriteLine("All Books:");

        foreach (var book in books)
        {
            Console.WriteLine(
                $"{book.Id} - {book.Title} - {book.Category} - {book.AvailableCopies}");
        }

        // 2. READ BY ID

        Console.Write("\nEnter book ID: ");

        if (int.TryParse(Console.ReadLine(), out int bookId))
        {
            var item = connection.QuerySingleOrDefault<Book>(
                "SELECT * FROM Books WHERE Id = @Id",
                new { Id = bookId });

            if (item == null)
            {
                Console.WriteLine("Book does not exist");
            }
            else
            {
                Console.WriteLine(
                    $"{item.Id} - {item.Title} - {item.Category} - {item.AvailableCopies}");
            }
        }
        else
        {
            Console.WriteLine("Invalid ID");
        }

        // 3. INSERT AND UPDATE

        string insertQuery = @"INSERT INTO Books (Title, Category, AvailableCopies)
                               VALUES (@Title, @Category, @AvailableCopies)";

        var parameters = new DynamicParameters(new
        {
            Title = "Computer Networks",
            Category = "Technology",
            AvailableCopies = 4
        });

        parameters.Add("Id", dbType: DbType.Int32, direction: ParameterDirection.Output);

        int inserted = connection.Execute(insertQuery + "; SET @Id = SCOPE_IDENTITY();", parameters);

        int id = parameters.Get<int>("Id");

        Console.WriteLine("\nRows inserted: " + inserted);

        int updated = connection.Execute(
            "UPDATE Books SET AvailableCopies = @AvailableCopies WHERE Id = @Id",
            new { AvailableCopies = 9, Id = id });

        Console.WriteLine("Rows updated: " + updated);

        // 4. DELETE

        int deleted = connection.Execute(
            "DELETE FROM Books WHERE Id = @Id",
            new { Id = id });

        Console.WriteLine("Rows deleted: " + deleted);

        // 5. ASYNCHRONOUS OPERATIONS

        using SqlConnection asyncConnection = new SqlConnection(connectionString);

        await asyncConnection.OpenAsync();

        int rows = await asyncConnection.ExecuteAsync(insertQuery, new
        {
            Title = "Nature Guide",
            Category = "Science",
            AvailableCopies = 3
        });

        Console.WriteLine("\nRows inserted: " + rows);

        var allBooks = await asyncConnection.QueryAsync<Book>("SELECT * FROM Books");

        foreach (var book in allBooks)
        {
            Console.WriteLine(
                $"{book.Id} - {book.Title} - {book.Category} - {book.AvailableCopies}");
        }
    }
}