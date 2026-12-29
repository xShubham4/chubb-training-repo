using Microsoft.EntityFrameworkCore;
using ProductAPI.Models;

namespace ProductAPI.Data
{
    public class ProductAPIContext(DbContextOptions<ProductAPIContext> options) : DbContext(options)
    {
        public DbSet<Product> Product { get; set; } = default!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            const string baseUrl = "https://cdn.dummyjson.com/product-images/";

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = 1, Title = "Mascara", Description = "Lengthening mascara", Category = "beauty", Price = 9.99m, Stock = 99, Thumbnail = baseUrl + "beauty/essence-mascara-lash-princess/thumbnail.webp" },
                new Product { Id = 2, Title = "Eyeshadow Palette", Description = "Palette with mirror", Category = "beauty", Price = 19.99m, Stock = 34, Thumbnail = baseUrl + "beauty/eyeshadow-palette-with-mirror/thumbnail.webp" },
                new Product { Id = 3, Title = "Red Lipstick", Description = "Creamy red lipstick", Category = "beauty", Price = 12.99m, Stock = 91, Thumbnail = baseUrl + "beauty/red-lipstick/thumbnail.webp" },
                new Product { Id = 4, Title = "Calvin Klein CK One", Description = "Unisex fragrance", Category = "fragrances", Price = 49.99m, Stock = 29, Thumbnail = baseUrl + "fragrances/calvin-klein-ck-one/thumbnail.webp" },
                new Product { Id = 5, Title = "Gucci Bloom", Description = "Floral fragrance", Category = "fragrances", Price = 79.99m, Stock = 91, Thumbnail = baseUrl + "fragrances/gucci-bloom-eau-de/thumbnail.webp" },
                new Product { Id = 6, Title = "Annibale Colombo Bed", Description = "Luxury bed frame", Category = "furniture", Price = 1899.99m, Stock = 88, Thumbnail = baseUrl + "furniture/annibale-colombo-bed/thumbnail.webp" },
                new Product { Id = 7, Title = "Annibale Colombo Sofa", Description = "Upholstered sofa", Category = "furniture", Price = 2499.99m, Stock = 60, Thumbnail = baseUrl + "furniture/annibale-colombo-sofa/thumbnail.webp" },
                new Product { Id = 8, Title = "Bedside Table", Description = "African cherry table", Category = "furniture", Price = 299.99m, Stock = 64, Thumbnail = baseUrl + "furniture/bedside-table-african-cherry/thumbnail.webp" }
            );
        }
    }
}