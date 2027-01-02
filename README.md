# ShopEase – E-Commerce Web Application

A beginner-friendly full-stack e-commerce demo built with **HTML, CSS, JavaScript, Java 21, Spring Boot, and MySQL**. The project demonstrates how a browser-based shopping interface communicates with a REST API and stores product data in a relational database.

## Project Overview

ShopEase provides a simple product-browsing experience with a Java REST API for managing products.

### Features

**Frontend**
- Browse products loaded from the backend API
- Search products by name or description
- Filter products by category
- Sort products by price or name
- Add products to a shopping cart
- View cart items and totals
- Persist cart data in browser `localStorage`

**Backend**
- RESTful product API built with Spring Boot
- Create, read, update, and delete product records
- Persist product data using Spring Data JPA
- Validate incoming product data

**Database**
- MySQL database schema
- Sample product data for local development

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java 21, Spring Boot 3.5.6 |
| Persistence | Spring Data JPA, Hibernate |
| Database | MySQL 8+ |
| Build tool | Apache Maven 3.9+ |
| API style | REST |

## Project Structure

```text
e-com/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/com/shopease/
│           │   ├── ShopEaseApplication.java
│           │   └── product/
│           │       ├── Product.java
│           │       ├── ProductRepository.java
│           │       └── ProductController.java
│           └── resources/
│               └── application.properties
├── database/
│   ├── schema.sql
│   └── sample-data.sql
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Java Development Kit (JDK) 21
- Apache Maven 3.9 or later
- MySQL Server 8 or later
- A modern web browser

Check Java and Maven installations:

```bash
java -version
mvn -version
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/sai-revalla/e-com.git
cd e-com
```

### 2. Create and populate the database

Run these SQL scripts in order using MySQL:

1. `database/schema.sql`
2. `database/sample-data.sql`

The scripts create the `shopease` database and add sample products.

### 3. Configure database connection

The backend reads its database settings from environment variables. The defaults in `application.properties` are:

| Variable | Default |
|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3306/shopease` |
| `DB_USERNAME` | `root` |
| `DB_PASSWORD` | Empty |

Set these variables to match your local MySQL configuration. Do not commit real database passwords or other secrets to GitHub.

### 4. Start the Spring Boot backend

Open a terminal in the `backend` directory:

```bash
cd backend
mvn spring-boot:run
```

The API runs at:

```text
http://localhost:8080
```

### 5. Open the frontend

Open `frontend/index.html` in your browser. The frontend requests product data from:

```text
http://localhost:8080/api/products
```

Make sure the backend and MySQL database are running so products can load.

## Run with Docker Compose

Docker Compose runs the frontend, Spring Boot API, and MySQL database together.

### Prerequisite

Install and start Docker Desktop (or Docker Engine with the Docker Compose plugin).

### Start the application

From the repository root, run:

```bash
docker compose up --build
```

Open the application at:

- Frontend: http://localhost:8081
- Product API: http://localhost:8081/api/products

The MySQL container initializes the database from `database/docker-init/` the first time its data volume is created.

### Stop the application

```bash
docker compose down
```

To remove the containers and the database volume (this deletes the local database data):

```bash
docker compose down -v
```

The example credentials are intended only for local learning. Change them before using this setup outside your own machine, and never commit real secrets.

## REST API

Base URL: `http://localhost:8080/api/products`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get a product by ID |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |

### Example product request

Use this JSON body when calling `POST /api/products`:

```json
{
  "name": "Wireless Headphones",
  "description": "Bluetooth over-ear headphones",
  "price": 2499.00,
  "category": "Electronics",
  "imageUrl": "",
  "stock": 15
}
```

## Current Project Scope

This repository is a learning/demo project and is not production-ready.

- Product data is stored in MySQL.
- Shopping cart data is stored in the browser's `localStorage`.
- Checkout currently displays a demo message only.
- User registration, login, payment processing, order persistence, shipping, and production security/deployment are not implemented.

## Future Improvements

- Add user registration and authentication
- Implement order and checkout APIs
- Add automated backend tests
- Containerize the application with Docker
- Create a Jenkins CI/CD pipeline
- Deploy the application to a cloud environment

## Author

**Sai Kumar Revalla**

- GitHub: [sai-revalla](https://github.com/sai-revalla)
- Project: [e-com](https://github.com/sai-revalla/e-com)

---

*Built as a hands-on project to practise full-stack development and strengthen application deployment and DevOps skills.*
