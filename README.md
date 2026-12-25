# 188 Food Delivery App

Restaurants with menus and a full order flow with server-side total calculation.

Express REST API backend with a JSON file store (`data.json`, auto-created with seed data on first run). No external database required. The frontend in `public/` is served by the same server.

## Run

```bash
npm install
npm start
```

The server listens on `process.env.PORT` (default `3000`). Open `http://localhost:3000` for the frontend.

## API Endpoints

- `GET /health` - health check
- `GET /api/restaurants` - list restaurants (supports `?search=`)
- `GET /api/restaurants/:id` - get one restaurant with its menu
- `GET /api/restaurants/:id/menu` - get a restaurant menu
- `GET /api/orders` - list orders, newest first (supports `?status=`)
- `POST /api/orders` - place an order: restaurantId, customerName, address, items as [{ menuItemId, qty }]. The server computes subtotal, delivery fee and total from menu prices.
- `GET /api/orders/:id` - get one order
- `PATCH /api/orders/:id/status` - advance status one step: placed, preparing, out-for-delivery, delivered. Skipping or reversing a step returns 409.

## Notes

- Prices and delivery fees are in INR. Seeded with 3 restaurants, each with a 3-item menu.
- Responses use `{ "data": ... }` on success and `{ "error": "..." }` with a proper HTTP status code on failure.
- `data.json` and `node_modules` are gitignored. Delete `data.json` to reset to seed data.

Built by MITHAIGHAR TOUFIQ
