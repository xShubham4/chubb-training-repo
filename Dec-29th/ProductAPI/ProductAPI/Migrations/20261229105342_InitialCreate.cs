using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProductAPI.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Product",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Price = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false),
                    Thumbnail = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Product", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Product",
                columns: new[] { "Id", "Category", "Description", "Price", "Stock", "Thumbnail", "Title" },
                values: new object[,]
                {
                    { 1, "beauty", "Lengthening mascara", 9.99m, 99, "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp", "Mascara" },
                    { 2, "beauty", "Palette with mirror", 19.99m, 34, "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp", "Eyeshadow Palette" },
                    { 3, "beauty", "Creamy red lipstick", 12.99m, 91, "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp", "Red Lipstick" },
                    { 4, "fragrances", "Unisex fragrance", 49.99m, 29, "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp", "Calvin Klein CK One" },
                    { 5, "fragrances", "Floral fragrance", 79.99m, 91, "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp", "Gucci Bloom" },
                    { 6, "furniture", "Luxury bed frame", 1899.99m, 88, "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp", "Annibale Colombo Bed" },
                    { 7, "furniture", "Upholstered sofa", 2499.99m, 60, "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp", "Annibale Colombo Sofa" },
                    { 8, "furniture", "African cherry table", 299.99m, 64, "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp", "Bedside Table" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Product");
        }
    }
}
