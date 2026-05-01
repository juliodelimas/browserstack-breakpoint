# E-commerce REST API

## Description
This project is a REST API built with JavaScript and Express for an e-commerce scenario.  
It allows user registration, login with JWT token generation, and checkout computation in memory.

## Installation
1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

## How to Run
Start the API:

```bash
npm start
```

The API runs by default on `http://localhost:3000`.

Swagger documentation is available at:

`http://localhost:3000/docs`

## Rules
- Checkout accepts only `cash` or `credit_card`.
- `cash` applies a 10% discount.
- Only authenticated users can use checkout.
- Checkout only computes values and does not persist data.
- Everything runs in memory (no database).

## Data Already Existent
### Users
- `alice@example.com` / `alice123`
- `bob@example.com` / `bob123`
- `carol@example.com` / `carol123`

### Products
- `id: 1` - Laptop - `1200`
- `id: 2` - Headphones - `150`
- `id: 3` - Mouse - `50`

## How to Use the REST API
### 1) Healthcheck
`GET /healthcheck`

### 2) Register
`POST /register`

Body example:

```json
{
  "name": "David Brown",
  "email": "david@example.com",
  "password": "david123"
}
```

### 3) Login
`POST /login`

Body example:

```json
{
  "email": "alice@example.com",
  "password": "alice123"
}
```

Response includes a `token`.

### 4) Checkout (Authenticated)
`POST /checkout`

Headers:
- `Authorization: Bearer <token>`

Body example:

```json
{
  "paymentMethod": "cash",
  "items": [
    { "productId": 1, "quantity": 1 },
    { "productId": 3, "quantity": 2 }
  ]
}
```

The response returns computed subtotal, discount, and total.
