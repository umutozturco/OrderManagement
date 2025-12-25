Order Management System

A full-stack application built with a clean backend architecture and a modern React-based frontend.

The project focuses on maintainability, scalability, and real-world development patterns.


Architecture Overview

Backend
- ASP.NET Core Web API
- Clean Architecture
- CQRS with MediatR
- Entity Framework Core
- SQLite (local development)
- FluentValidation
- Centralized exception handling middleware

Project structure:
OrderManagement.Api
OrderManagement.Application
OrderManagement.Domain
OrderManagement.Infrastructure

Controllers are kept thin and communicate only through MediatR commands and queries.


Frontend
- React + TypeScript
- Vite
- Redux Toolkit
- Material UI (MUI)
- DevExpress React Grid

Features:
- Customer listing
- Create, update, and delete operations
- Inline editing inside the data grid
- Confirmation for delete actions
- User feedback via snackbar notifications


Getting Started

Backend
1. Navigate to OrderManagement.Api
2. Run: dotnet run

Frontend
1. Navigate to client
2. Run: npm install
3. Run: npm run dev

The frontend uses a development proxy to communicate with the backend API.


API Endpoints

Customers
- GET    /api/Customers
- POST   /api/Customers
- PUT    /api/Customers/{id}
- DELETE /api/Customers/{id}


Tech Stack

Backend
- ASP.NET Core
- MediatR
- Entity Framework Core
- FluentValidation

Frontend
- React
- Redux Toolkit
- Material UI
- DevExpress Grid


Notes
- SQLite is used for local development only.
- Build artifacts and environment files are excluded from version control.
- The project is structured to be easily extendable with additional modules.


License
This project is provided for demonstration and learning purposes.
