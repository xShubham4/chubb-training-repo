using Microsoft.EntityFrameworkCore;

public class WebApiContext(DbContextOptions<WebApiContext> options) : DbContext(options)
{
    public DbSet<WebApi.Models.Student> Student { get; set; } = default!;
}
