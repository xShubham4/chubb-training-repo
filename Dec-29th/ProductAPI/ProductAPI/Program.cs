using Microsoft.EntityFrameworkCore;
using ProductAPI.Data;
using ProductAPI.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ProductAPIContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("ProductAPIContext")));

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
        policy.WithOrigins("http://localhost:4200").AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<ProductAPIContext>();

    if (!context.Product.Any())
    {
        const string baseUrl = "https://cdn.dummyjson.com/product-images/";

        context.Product.AddRange(
            new Product { Title = "Mascara", Description = "Lengthening mascara", Category = "beauty", Price = 9.99m, Stock = 99, Thumbnail = baseUrl + "beauty/essence-mascara-lash-princess/thumbnail.webp" },
            new Product { Title = "Eyeshadow Palette", Description = "Palette with mirror", Category = "beauty", Price = 19.99m, Stock = 34, Thumbnail = baseUrl + "beauty/eyeshadow-palette-with-mirror/thumbnail.webp" },
            new Product { Title = "Red Lipstick", Description = "Creamy red lipstick", Category = "beauty", Price = 12.99m, Stock = 91, Thumbnail = baseUrl + "beauty/red-lipstick/thumbnail.webp" },
            new Product { Title = "Calvin Klein CK One", Description = "Unisex fragrance", Category = "fragrances", Price = 49.99m, Stock = 29, Thumbnail = baseUrl + "fragrances/calvin-klein-ck-one/thumbnail.webp" },
            new Product { Title = "Gucci Bloom", Description = "Floral fragrance", Category = "fragrances", Price = 79.99m, Stock = 91, Thumbnail = baseUrl + "fragrances/gucci-bloom-eau-de/thumbnail.webp" },
            new Product { Title = "Annibale Colombo Bed", Description = "Luxury bed frame", Category = "furniture", Price = 1899.99m, Stock = 88, Thumbnail = baseUrl + "furniture/annibale-colombo-bed/thumbnail.webp" },
            new Product { Title = "Annibale Colombo Sofa", Description = "Upholstered sofa", Category = "furniture", Price = 2499.99m, Stock = 60, Thumbnail = baseUrl + "furniture/annibale-colombo-sofa/thumbnail.webp" },
            new Product { Title = "Bedside Table", Description = "African cherry table", Category = "furniture", Price = 299.99m, Stock = 64, Thumbnail = baseUrl + "furniture/bedside-table-african-cherry/thumbnail.webp" }
        );

        context.SaveChanges();
    }
}

app.UseHttpsRedirection();
app.UseCors("AllowAngular");
app.UseAuthorization();
app.MapControllers();

app.Run();