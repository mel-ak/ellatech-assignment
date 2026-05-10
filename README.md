# Ellatech Backend Assignment

A backend service built with NestJS, PostgreSQL, and TypeORM for managing users, products, inventory adjustments, and transaction history.

---

## Tech Stack

- NestJS
- PostgreSQL
- TypeORM
- Docker Compose
- TypeScript

---

## Features

- Create users
- Create products
- Adjust product inventory (IN / OUT)
- View product stock status
- View transaction history
- Database migrations
- DTO validation
- Transaction-safe stock updates

---

## Project Setup

### 1. Clone repository

git clone <your-repo-url>

cd ellatech-assignment

---

### 2. Start containers

docker compose up --build -d

---

### 3. Run migrations

docker exec -it ellatech-api sh

npm run migration:run

---

### 4. Start API

The API will run on:

http://localhost:3000

---

## API Endpoints

### Create User

POST /users

Request:

{
  "name": "Melak",
  "email": "melak@example.com"
}

Response:

201 Created

---

### Create Product

POST /products

Request:

{
  "name": "MacBook Pro",
  "sku": "MBP001",
  "stock": 10
}

Response:

201 Created

---

### Adjust Product Inventory

PUT /products/adjust

Request:

{
  "productId": 1,
  "userId": 1,
  "type": "OUT",
  "quantity": 2
}

Response:

{
  "message": "Stock updated successfully",
  "previousStock": 10,
  "newStock": 8
}

---

### Get Product Status

GET /products/status/1

Response:

{
  "id": 1,
  "name": "MacBook Pro",
  "sku": "MBP001",
  "stock": 8
}

---

### Get Transactions

GET /transactions

---

## Assumptions

- Product adjustments represent inventory movement.
- Every inventory change must create a transaction record.
- A valid user is required for every stock adjustment.

---

## Trade-offs

Due to the time-box:

- Authentication was not implemented.
- Pagination was not added for transaction history.
- Unit tests were not included.

---

## Improvements With More Time

- Add authentication and authorization
- Add unit and integration tests
- Add Swagger API documentation
- Add pagination and filtering
- Add optimistic locking for concurrent stock updates