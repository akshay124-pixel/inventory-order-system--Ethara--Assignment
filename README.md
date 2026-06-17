# Inventory & Order Management System

A complete full-stack application for managing products, customers, and orders with automatic inventory tracking.

## Tech Stack

**Backend:** Python FastAPI, PostgreSQL, SQLAlchemy, Pydantic, Alembic  
**Frontend:** React 18, Bootstrap 5, Axios, React Router, React Toastify

## Features

- ✅ **Products:** CRUD, search, low stock alerts, unique SKU validation
- ✅ **Customers:** CRUD, search, unique email validation
- ✅ **Orders:** Create with stock validation, automatic stock reduction, total calculation
- ✅ **Dashboard:** Real-time statistics, revenue tracking, low stock alerts

## Quick Start with Docker

1. **Start the application:**
```bash
docker-compose up --build
```

2. **Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

3. **Stop:**
```bash
docker-compose down
```

## Manual Setup (Optional)

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows (use 'source venv/bin/activate' on Mac/Linux)
pip install -r requirements.txt
# Create .env file with DATABASE_URL
python main.py
```

### Frontend
```bash
cd frontend
npm install
# Create .env file with REACT_APP_API_URL
npm start
```

## Environment Variables

**Backend (.env):**
```
DATABASE_URL=postgresql://inventory_user:inventory_pass@localhost:5432/inventory_db
CORS_ORIGINS=http://localhost:3000
```

**Frontend (.env):**
```
REACT_APP_API_URL=http://localhost:8000/api
```

## API Endpoints

**Products:** GET, POST, PUT, DELETE `/api/products`  
**Customers:** GET, POST, PUT, DELETE `/api/customers`  
**Orders:** GET, POST `/api/orders`  
**Dashboard Stats:** GET `/api/orders/dashboard/stats`

Full API documentation: http://localhost:8000/docs

## Testing

Create test data through the UI or use cURL:

```bash
# Create a product
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop","sku":"LAP-001","price":999.99,"stock_quantity":50}'

# Create a customer
curl -X POST http://localhost:8000/api/customers \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"+1234567890"}'

# Create an order
curl -X POST http://localhost:8000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer_id":1,"product_id":1,"quantity":2}'
```

## Project Structure

```
inventory-order-system/
├── backend/
│   ├── app/
│   │   ├── config/          # Settings
│   │   ├── controllers/     # API routes
│   │   ├── database/        # DB connection
│   │   ├── models/          # Database models
│   │   ├── schemas/         # Validation schemas
│   │   └── services/        # Business logic
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/           # Page components
│   │   └── services/        # API services
│   └── package.json
└── docker-compose.yml
```

## Business Rules

- **Products:** SKU must be unique, price > 0, low stock alert at ≤10 items
- **Customers:** Email must be unique and valid format
- **Orders:** Validates stock before creation, automatically reduces stock, calculates total amount

## Troubleshooting

```bash
# Reset everything
docker-compose down -v
docker-compose up --build

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
```

## License

MIT License
