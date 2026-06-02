# Order Status API – Ultimate AI Demo

A mock API that returns fake order data, designed to demonstrate API integration with Ultimate AI.

---

## Quick Start

```bash
npm install
npm start
```

The server runs on `http://localhost:3000` by default (set the `PORT` env var to change it).

---

## Endpoint

### `GET /api/order/:reference`

Returns order details for a given booking reference.

**Example request:**

```
GET /api/order/BK-10234
```

**Success response (200):**

```json
{
  "success": true,
  "order": {
    "reference": "BK-10234",
    "customerName": "Sarah Thompson",
    "status": "confirmed",
    "items": ["Wireless Headphones x1", "USB-C Cable x2"],
    "total": "£89.97",
    "orderDate": "2026-05-28",
    "estimatedDelivery": "2026-06-05",
    "shippingAddress": "14 King Street, Manchester, M2 4WQ"
  }
}
```

**Not-found response (404):**

```json
{
  "success": false,
  "message": "No order found for reference \"BK-99999\". Please check and try again."
}
```

---

## Test Booking References

| Reference  | Status      | Scenario                              |
|------------|-------------|---------------------------------------|
| BK-10234   | confirmed   | Happy path – order confirmed          |
| BK-20891   | processing  | Order still being processed           |
| BK-30456   | shipped     | Order shipped, includes tracking no.  |
| BK-40012   | cancelled   | Order cancelled, refund in progress   |

---

## Ultimate AI Integration Guide

### 1. Deploy the API

Host this server somewhere publicly accessible so Ultimate AI can reach it.  
Options: **Render**, **Railway**, **Heroku**, **Fly.io**, or any VPS.

### 2. Create an API Integration in Ultimate AI

- Go to **Integrations → API** in Ultimate AI.
- Add a new HTTP integration.
- **Method:** GET  
- **URL:** `https://your-deployed-url.com/api/order/{{booking_reference}}`  
- Replace `{{booking_reference}}` with the variable you collect from the customer.

### 3. Build the Dialogue Flow

```
Customer: "Is my order confirmed?"
    ↓
Bot: "Sure! Can I have your booking reference? It starts with BK-"
    ↓
Customer: "BK-10234"
    ↓
Bot stores input as {{booking_reference}}
    ↓
Bot calls GET /api/order/{{booking_reference}}
    ↓
Bot reads response:
  • success = true  → "Great news! Your order {{reference}} is {{status}}.
                        Items: {{items}}. Estimated delivery: {{estimatedDelivery}}."
  • success = false → "I couldn't find that reference. Could you double-check it?"
```

### 4. Test It

Use the four test references above to walk through each scenario in the Ultimate AI simulator.

---

## Health Check

```
GET /api/health
→ { "status": "ok", "timestamp": "..." }
```
