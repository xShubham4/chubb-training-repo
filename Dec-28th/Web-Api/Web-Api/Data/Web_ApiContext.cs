using Microsoft.EntityFrameworkCore;
using Web_Api.Models;

public class Web_ApiContext(DbContextOptions<Web_ApiContext> options) : DbContext(options)
{
    public DbSet<Web_Api.Models.Student> Student { get; set; } = default!;
    public DbSet<Course> Courses { get; set; } = default!;
    public DbSet<Employee> Employee { get; set; } = default!;
}