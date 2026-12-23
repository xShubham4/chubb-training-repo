using System;
using System.Collections.Generic;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }

    public Product(int id, string name, decimal price, int quantity)
    {
        Id = id;
        Name = name;
        Price = price;
        Quantity = quantity;
    }

    public override string ToString()
    {
        return $"{Id} | {Name} | Price: {Price} | Quantity: {Quantity}";
    }
}

class Inventory
{
    private List<Product> products = new List<Product>();

    private Product FindById(int productId)
    {
        foreach (Product product in products)
        {
            if (product.Id == productId)
                return product;
        }
        return null;
    }

    public void AddProduct(Product newProduct)
    {
        if (FindById(newProduct.Id) != null)
        {
            Console.WriteLine($"Cannot add: ID {newProduct.Id} already exists.");
            return;
        }
        products.Add(newProduct);
        Console.WriteLine($"Added: {newProduct}");
    }

    public void SearchProduct(int productId)
    {
        Product product = FindById(productId);
        if (product == null)
            Console.WriteLine($"Product {productId} not found.");
        else
            Console.WriteLine($"Found: {product}");
    }

    public void UpdateQuantity(int productId, int newQuantity)
    {
        Product product = FindById(productId);
        if (product == null)
        {
            Console.WriteLine($"Cannot update: product {productId} not found.");
            return;
        }
        if (newQuantity < 0)
        {
            Console.WriteLine("Cannot update: quantity cannot be negative.");
            return;
        }
        product.Quantity = newQuantity;
        Console.WriteLine($"Updated: {product}");
    }

    public void RemoveProduct(int productId)
    {
        Product product = FindById(productId);
        if (product == null)
        {
            Console.WriteLine($"Cannot remove: product {productId} not found.");
            return;
        }
        products.Remove(product);
        Console.WriteLine($"Removed: {product}");
    }

    public void DisplayLowStock(int limit)
    {
        Console.WriteLine($"Products with quantity below {limit}:");
        bool found = false;
        foreach (Product product in products)
        {
            if (product.Quantity < limit)
            {
                Console.WriteLine(product);
                found = true;
            }
        }
        if (!found)
            Console.WriteLine("None.");
    }

    public void DisplayTotalValue()
    {
        decimal totalValue = 0;
        foreach (Product product in products)
        {
            totalValue += product.Price * product.Quantity;
        }
        Console.WriteLine($"Total inventory value: {totalValue}");
    }

    public void DisplayMostExpensive()
    {
        if (products.Count == 0)
        {
            Console.WriteLine("Inventory is empty.");
            return;
        }
        Product mostExpensive = products[0];
        foreach (Product product in products)
        {
            if (product.Price > mostExpensive.Price)
                mostExpensive = product;
        }
        Console.WriteLine($"Most expensive: {mostExpensive}");
    }
}
