# ShopEase E-commerce

A beginner-friendly shopping website with an HTML/CSS/JavaScript frontend, Java 21 + Spring Boot REST API, and MySQL database.

## Project structure

```
shopease-ecommerce/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/shopease/
│       │   ├── ShopEaseApplication.java
│       │   └── product/
│       │       ├── Product.java
│       │       ├── ProductRepository.java
│       │       └── ProductController.java
│       └── resources/application.properties
└── database/
    ├── schema.sql
    └── sample-data.sql
```

## Requirements
- Java 21
- Maven 3.9+
- MySQL 8+

## 1. Create the database
Run the scripts in order in MySQL:
1. `database/schema.sql`
2. `database/sample-data.sql`

## 2. Configure the database
Set environment variables before starting the backend:
- `DB_URL` (example: `jdbc:mysql://localhost:3306/shopease`)
- `DB_USERNAME`
- `DB_PASSWORD`

The application does not contain a real database password. Update the environment variables for your own machine.

## 3. Start the backend
Open a terminal in the `backend` folder and run:

```bash
mvn spring-boot:run
```

The API starts at `http://localhost:8080`.

## 4. Open the frontend
Open `frontend/index.html` in a browser. The frontend requests products from `http://localhost:8080/api/products`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | List products |
| GET | /api/products/{id} | Get one product |
| POST | /api/products | Add a product |
| PUT | /api/products/{id} | Update a product |
| DELETE | /api/products/{id} | Delete a product |

Example product JSON:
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

## Current scope
This is a starter/demo project. Product records are stored in MySQL and the browser cart is stored in localStorage. Checkout is a demo interaction only; real customer accounts, order persistence, payment processing, shipping, security hardening, and production deployment are not implemented.
