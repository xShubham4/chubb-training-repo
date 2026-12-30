using System;
using System.Data;
using Microsoft.Data.SqlClient;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString =
            "Server=localhost;Database=LibraryPracticeDB;Trusted_Connection=True;TrustServerCertificate=True;";

        // 1. CONNECTION

        using (SqlConnection testConnection = new SqlConnection(connectionString))
        {
            Console.WriteLine("Before Open: " + testConnection.State);

            testConnection.Open();

            Console.WriteLine("After Open: " + testConnection.State);
        }

        using SqlConnection connection = new SqlConnection(connectionString);

        connection.Open();

        // 2. READ

        Console.WriteLine("\nAll Books:");

        using (SqlCommand readCommand = new SqlCommand("SELECT * FROM Books", connection))
        using (SqlDataReader reader = readCommand.ExecuteReader())
        {
            while (reader.Read())
            {
                Console.WriteLine(
                    $"{reader["Id"]} - {reader["Title"]} - {reader["Category"]} - {reader["AvailableCopies"]}");
            }
        }

        // 3. FILTER

        Console.Write("\nEnter category: ");

        string category = Console.ReadLine()!;

        using (SqlCommand filterCommand = new SqlCommand("SELECT * FROM Books WHERE Category = @Category", connection))
        {
            filterCommand.Parameters.Add("@Category", SqlDbType.NVarChar, 50).Value = category;

            using SqlDataReader reader = filterCommand.ExecuteReader();

            if (!reader.HasRows)
            {
                Console.WriteLine("No books found");
            }

            while (reader.Read())
            {
                Console.WriteLine(
                    $"{reader["Id"]} - {reader["Title"]} - {reader["Category"]} - {reader["AvailableCopies"]}");
            }
        }

        // 4. INSERT

        string insertQuery = @"INSERT INTO Books (Title, Category, AvailableCopies)
                               VALUES (@Title, @Category, @AvailableCopies);
                               SET @Id = SCOPE_IDENTITY();";

        int id;

        using (SqlCommand insertCommand = new SqlCommand(insertQuery, connection))
        {
            insertCommand.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "Data Structures";
            insertCommand.Parameters.Add("@Category", SqlDbType.NVarChar, 50).Value = "Technology";
            insertCommand.Parameters.Add("@AvailableCopies", SqlDbType.Int).Value = 5;
            insertCommand.Parameters.Add("@Id", SqlDbType.Int).Direction = ParameterDirection.Output;

            Console.WriteLine("\nRows inserted: " + insertCommand.ExecuteNonQuery());

            id = (int)insertCommand.Parameters["@Id"].Value;
        }

        // 5. UPDATE AND DELETE

        using (SqlCommand updateCommand = new SqlCommand("UPDATE Books SET AvailableCopies = @AvailableCopies WHERE Id = @Id", connection))
        {
            updateCommand.Parameters.Add("@AvailableCopies", SqlDbType.Int).Value = 7;
            updateCommand.Parameters.Add("@Id", SqlDbType.Int).Value = id;

            Console.WriteLine("Rows updated: " + updateCommand.ExecuteNonQuery());
        }

        using (SqlCommand deleteCommand = new SqlCommand("DELETE FROM Books WHERE Id = @Id", connection))
        {
            deleteCommand.Parameters.Add("@Id", SqlDbType.Int).Value = id;

            Console.WriteLine("Rows deleted: " + deleteCommand.ExecuteNonQuery());
        }

        // 6. SCALAR

        using (SqlCommand countCommand = new SqlCommand("SELECT COUNT(*) FROM Books", connection))
        {
            Console.WriteLine("\nTotal books: " + (int)countCommand.ExecuteScalar());
        }

        // 7. TRANSACTION

        using SqlCommand stockCommand = new SqlCommand("SELECT AvailableCopies FROM Books WHERE Id = 1", connection);

        for (int attempt = 1; attempt <= 2; attempt++)
        {
            Console.WriteLine($"\nAttempt {attempt}, stock before: {stockCommand.ExecuteScalar()}");

            using (SqlTransaction transaction = connection.BeginTransaction())
            {
                try
                {
                    string borrowQuery = @"UPDATE Books
                                           SET AvailableCopies = AvailableCopies - 1
                                           WHERE Id = @BookId
                                           AND AvailableCopies > 0";

                    using SqlCommand borrowCommand =
                        new SqlCommand(borrowQuery, connection, transaction);

                    borrowCommand.Parameters.Add("@BookId", SqlDbType.Int).Value = 1;

                    if (borrowCommand.ExecuteNonQuery() == 0)
                    {
                        throw new Exception("No copies available");
                    }

                    string loanQuery = @"INSERT INTO BookLoans (LoanCode, BookId, Borrower)
                                         VALUES (@LoanCode, @BookId, @Borrower)";

                    using SqlCommand loanCommand =
                        new SqlCommand(loanQuery, connection, transaction);

                    loanCommand.Parameters.Add("@LoanCode", SqlDbType.NVarChar, 20).Value = "L003";
                    loanCommand.Parameters.Add("@BookId", SqlDbType.Int).Value = 1;
                    loanCommand.Parameters.Add("@Borrower", SqlDbType.NVarChar, 100).Value = "Anil";

                    loanCommand.ExecuteNonQuery();

                    transaction.Commit();

                    Console.WriteLine("Transaction committed successfully");
                }
                catch (Exception ex)
                {
                    transaction.Rollback();

                    Console.WriteLine("Error: " + ex.Message);
                    Console.WriteLine("Transaction rolled back");
                }
            }

            Console.WriteLine($"Stock after: {stockCommand.ExecuteScalar()}");
        }
    }
}