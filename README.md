# Food Order App - Order Management

Full-stack order management feature for a food delivery app. Users can browse a menu, add items to a cart, enter delivery details, place an order, and track simulated order status updates.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Real-time updates: Server-Sent Events
- Backend tests: Jest + Supertest
- Frontend tests: Vitest + React Testing Library
- Storage: In-memory menu and orders

## Project Structure

```text
food-order-app/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── __tests__/
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── app.js
│   ├── tests/
│   └── server.js
├── .env.example
└── README.md
```

## Local Setup

Install server dependencies:

```bash
cd server
npm install
```

Install client dependencies:

```bash
cd client
npm install
```

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend:

```bash
cd client
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:4000`.

## Environment Variables

Copy `.env.example` values into the relevant deployment environment.

Server:

```text
PORT=4000
CLIENT_ORIGIN=http://localhost:5173
```

Client:

```text
VITE_API_URL=http://localhost:4000
```

For local development, `VITE_API_URL` can be omitted because Vite proxying handles `/api`.

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/menu` | Retrieve menu items |
| GET | `/api/orders` | List all orders |
| POST | `/api/orders` | Place a new order |
| GET | `/api/orders/:id` | Retrieve one order |
| PATCH | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id` | Delete an order |
| GET | `/api/orders/:id/stream` | Subscribe to order status updates |

## Order Payload

```json
{
  "customer": {
    "name": "Asha Sharma",
    "address": "22 Market Street",
    "phone": "9876543210"
  },
  "items": [
    {
      "id": "pizza-margherita",
      "quantity": 2
    }
  ]
}
```

Validation rules:

- `customer.name` and `customer.address` are required non-empty strings.
- `customer.phone` must be exactly 10 digits.
- `items` must contain at least one item.
- Each item must match an existing menu item and have `quantity >= 1`.

## Order Status Flow

Orders start as `Order Received`, then the backend simulates:

```text
Order Received -> Preparing -> Out for Delivery -> Delivered
```

The frontend subscribes with `EventSource` and updates the status stepper when the server publishes a new status.

## Tests

Run backend tests:

```bash
cd server
npm test
```

Run frontend tests:

```bash
cd client
npm test
```

Build the frontend:

```bash
cd client
npm run build
```

## Deployment Notes

- Deploy `server` to a Node host such as Render.
- Set `CLIENT_ORIGIN` to the deployed frontend URL.
- Deploy `client` to Vercel or Netlify.
- Set `VITE_API_URL` to the deployed backend URL.
