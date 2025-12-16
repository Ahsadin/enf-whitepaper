# Neumark 800 Backend Proxy (Node + Express)

API proxy between the Expo app and WooCommerce. Stores WooCommerce credentials securely in `.env` and exposes only the endpoints the app needs.

## Prerequisites
- Node.js 18+

## Setup
```bash
cd neumark800-backend
cp .env.example .env
# fill WC_CONSUMER_KEY, WC_CONSUMER_SECRET, WC_BASE_URL
npm install
npm run dev
```
The server defaults to port 4000. The Expo app should use this base URL in `app.json` (`extra.apiBaseUrl`).

## Endpoints
- `GET /categories`
- `GET /products?category=food|grocery`
- `GET /product/:id`
- `POST /order`
- `GET /order/:id`
- `POST /push/register`
- `POST /push/send`

## WooCommerce Integration
WooCommerce REST API calls are made with Basic Auth using the consumer key/secret from environment variables. All calls are centralized in `src/index.ts`.

## Push Notifications
Tokens are stored in-memory for the prototype and sent using `expo-server-sdk`. For production, replace with persistent storage.
