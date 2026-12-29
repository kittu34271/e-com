# ShopEase E-Commerce Starter

A learning project for an online shopping website built with:
- Frontend: HTML, CSS and vanilla JavaScript
- Backend: Java 21, Spring Boot 3.5.6 and Spring Data JPA
- Database: MySQL 8

## Project layout
```
frontend/   Static storefront
backend/    Spring Boot REST API
database/   MySQL schema and sample data
```

## Requirements
Java 21, Maven 3.9+, MySQL 8 and a modern browser.

## Database setup
Run `database/schema.sql`, then `database/sample-data.sql` in MySQL.

## Backend setup
Set database environment variables before starting the API.

PowerShell:
```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/shopease"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Linux/macOS:
```bash
export DB_URL="jdbc:mysql://localhost:3306/shopease"
export DB_USERNAME="root"
export DB_PASSWORD="your_mysql_password"
```

Then:
```bash
cd backend
mvn spring-boot:run
```
API base URL: `http://localhost:8080`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | List products |
| GET | /api/products/{id} | Get a product |
| POST | /api/products | Create a product |
| PUT | /api/products/{id} | Update a product |
| DELETE | /api/products/{id} | Delete a product |

Example request:
```json
{
  "name": "Wireless Headphones",
  "description": "Comfortable wireless headphones",
  "category": "Electronics",
  "price": 2499.00,
  "imageUrl": "",
  "stock": 15
}
```

## Frontend
Open `frontend/index.html` in a browser. It calls the API when it is running and uses sample catalogue items if the API is unavailable.

## Scope and limitations
This is a starter project, not a production-ready store. It has product browsing, search, category filtering, sorting, a browser-local demo cart and product CRUD endpoints. It does not yet have customer authentication, persistent carts/orders, payment processing, shipping integration or deployment configuration. Checkout is a demo only and does not process payment or create an order.

Never commit real passwords or API secrets.
