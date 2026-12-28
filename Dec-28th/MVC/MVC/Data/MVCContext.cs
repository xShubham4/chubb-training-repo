using Microsoft.EntityFrameworkCore;

public class MVCContext(DbContextOptions<MVCContext> options) : DbContext(options)
{
    public DbSet<MVC.Models.Student> Student { get; set; } = default!;
}
