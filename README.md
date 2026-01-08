# Payment Gateway with Multi-Method Processing & Hosted Checkout

## 📌 Overview
This project implements a **fully dockerized payment gateway system** similar to Razorpay or Stripe.  
It supports **merchant authentication, order management, UPI & card payment processing, a hosted checkout page, and a merchant dashboard** with real-time statistics.

The project demonstrates backend API design, payment validation logic, transaction lifecycle management, and frontend integration.

---

## 🧱 Tech Stack
- **Backend:** Node.js, Express
- **Database:** PostgreSQL
- **Frontend Dashboard:** HTML, CSS, JavaScript
- **Checkout Page:** HTML, CSS, JavaScript
- **Containerization:** Docker, Docker Compose

---

## 🐳 Dockerized Architecture
All services run using a single command:

```bash
docker-compose up -d
Services & Ports
Service	Port
API	8000
Dashboard	3000
Checkout Page	3001
PostgreSQL	5432

🗄️ Database Schema
The database includes the following tables:

Merchants

Orders

Payments

Proper relationships, indexes, and timestamps are implemented.

Test Merchant (Auto-Seeded)
A test merchant is automatically created on startup:

yaml
Copy code
Email: test@example.com
API Key: key_test_abc123
API Secret: secret_test_xyz789
🔐 Authentication
Merchant APIs are protected using:

X-Api-Key

X-Api-Secret

Checkout APIs are public and used for customer payment flow.

🔌 API Endpoints
Health Check
http
Copy code
GET /health
Orders
http
Copy code
POST /api/v1/orders
GET  /api/v1/orders/:order_id
GET  /api/v1/orders/:order_id/public
Payments
http
Copy code
POST /api/v1/payments
POST /api/v1/payments/public
GET  /api/v1/payments
GET  /api/v1/payments/:payment_id
Test Endpoint
http
Copy code
GET /api/v1/test/merchant
💳 Payment Features
UPI Payments

VPA format validation

Simulated success/failure

Card Payments

Luhn algorithm validation

Card network detection

Expiry date validation

Stores only last 4 digits of card number

Payment Status Flow
nginx
Copy code
processing → success / failed
🛒 Hosted Checkout Page
URL format:


http://localhost:3001/checkout?order_id=ORDER_ID
Features:

Fetches order details via public API

Supports UPI & Card payments

Displays processing, success, and failure states

Polls payment status every 2 seconds

Uses required data-test-id attributes

📊 Merchant Dashboard
URL:

bash
Copy code
http://localhost:3000/login.html
Login credentials:

makefile
Copy code
Email: test@example.com
Password: any value
Features:

Displays API credentials

Shows total transactions

Shows total successful amount

Shows payment success rate

Lists all transactions

▶️ How to Run
Prerequisites
Docker

Docker Compose

Start Application
bash
Copy code
docker-compose up -d
Stop Application
bash
Copy code
docker-compose down
🧪 Testing
The project can be tested using:

Browser (dashboard & checkout)

curl or Postman for API testing

All required endpoints, validations, and flows are fully implemented as per specification.