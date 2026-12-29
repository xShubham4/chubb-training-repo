# Chubb Training Repository

This repository contains the class notes, assignments, documentation, and hands-on exercises completed during the .NET Full Stack Development (FSD) training.

## Date-wise Session Summary

| Date | Topics and Practice |
| :--- | :--- |
| 07-12 | Git/GitHub basics, database queries, and RDBMS concepts |
| 08-12 | MS SQL, MongoDB concepts, indexing, and query practice |
| 09-12 | SDLC, Agile fundamentals, SOLID principles, and design patterns |
| 10-12 | JavaScript fundamentals, HTML/CSS portfolio practice, and Angular components and data binding |
| 11-12 | Angular calculators, component communication, employee management, marks management, routing, and services |
| 12-12 | Angular forms, retail store practice, and product management |
| 14-12 | Angular exercises, employee work, reactive forms, and RxJS practice |
| 15-12 | RxJS observables, observers, subscriptions, operators, `BehaviorSubject`, and Angular timer, exercise, cart, and cricket-score demos |
| 16-12 | Angular HTTP client practice with CRUD operations, API data services, HTTP interceptors, lifecycle events, `switchMap`, and post/user demos |
| 17-12 | Angular lifecycle hooks, custom pipes, routing, policy management, authentication concepts, authorization, and JWT |
| 18-12 | Angular nested routing, route guards, lazy loading, query parameters, route resolvers, and authentication exercises |
| 19-12 | Angular IT Helpdesk Portal exercise with JWT authentication, HTTP interceptors, role-based route guards, route resolvers, nested routing, and signals |
| 21-12 | Angular state management with NgRx, Angular testing practice, and C#/.NET fundamentals |
| 22-12 | C# object-oriented programming and collection exercises |
| 23-12 | C# collections, LINQ, extension methods, and console application exercises |
| 24-12 | ASP.NET Core MVC fundamentals and Entity Framework practice |
| 28-12 | ASP.NET Core MVC and Web API applications, CRUD operations, Entity Framework migrations, student/employee/course models, and product/order APIs |
| 29-12 | SQL Server connectivity and Dapper practice, EF Core transactions, product REST API, and Angular employee/product applications |

## Repository Structure

| Folder | Contents |
| :--- | :--- |
| `Dec-07th` | RDBMS documentation and SQL basics |
| `Dec-08th` | MongoDB and MS SQL exercises and queries |
| `Dec-09th` | SDLC, Agile, SOLID principles, and design pattern documentation |
| `Dec-10th` | JavaScript exercises, a portfolio project, and Angular projects |
| `Dec-11th/Angular` | Calculator, component communication, employee, marks, routing, and service demos |
| `Dec-12th` | Retail store, forms demo, and product management applications |
| `Dec-14th` | Angular exercises, employee work, reactive forms, and RxJS practice |
| `Dec-15th` | RxJS exercises and demos: countdown timer, observable exercises, cart and cricket-score `BehaviorSubject` demos, plus RxJS reference diagrams |
| `Dec-16th` | Angular HTTP demos for user and post management, including CRUD services, HTTP interceptors, lifecycle events, and `switchMap` reference material |
| `Dec-17th` | Angular lifecycle hook demos, custom pipe exercises, an insurance application with routing and policy services, and authentication/JWT documentation |
| `Dec-18th` | Learning portal with nested routes and course filtering, query parameter practice, authentication guards, lazy-loaded routes, route resolvers, and related screenshots |
| `Dec-19th` | IT Helpdesk Portal exercise PDF and Angular application with JWT login, auth interceptor, auth/admin guards, profile/ticket resolvers, nested dashboard routing, and signal-based stores |
| `Dec-21st` | NgRx state demo, Angular testing demo, NgRx documentation, and C#/.NET exercises |
| `Dec-22nd` | C# console exercises covering collections, classes, inheritance, interfaces, inventory, reports, shapes, and vehicles |
| `Dec-23rd` | C# collection exercises, LINQ-style operations, training system examples, and extension methods |
| `Dec-24th` | ASP.NET Core .NET 10 MVC application with controllers, models, views, static assets, and related framework notes |
| `Dec-28th` | ASP.NET Core MVC and MVC exercise projects, plus Web API projects for employees, courses, students, products, and orders with EF Core and SQL Server |
| `Dec-29th` | Dapper and SQL Server console practice, a product REST API, and Angular employee and product applications connected to backend APIs |

## Technology Stack

- RDBMS and SQL
- MongoDB
- JavaScript and TypeScript
- Angular and RxJS
- NgRx
- C# and .NET
- ASP.NET Core MVC
- Entity Framework
- SQL Server
- Dapper
- REST APIs

## Prerequisites

- Node.js and npm for the JavaScript and Angular projects
- Angular CLI for running Angular applications:

```bash
npm install -g @angular/cli
```

- .NET 10 SDK for the C# console applications and ASP.NET Core MVC project

## Angular Applications

The Angular applications use npm and the Angular CLI. To run an application locally:

```bash
cd path/to/angular-project
npm install
ng serve
```

Open `http://localhost:4200/` in a browser. Use `npm start` when a project has a custom start script, or check the project's `package.json` for available commands.

## C# and ASP.NET Core Applications

Run a C# console project:

```bash
cd path/to/console-project
dotnet run
```

Run the ASP.NET Core MVC project:

```bash
cd Dec-24th/WebApplication1
dotnet run
```

The application URLs are printed in the terminal when the server starts.
