# Tanora E-commerce Backend

This is the backend API for the Tanora E-commerce application, built with Node.js, Express, and PostgreSQL.

## Features

- User authentication and authorization (JWT)
- Product management
- Order processing
- PostgreSQL database integration
- RESTful API endpoints

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up PostgreSQL database:**
   - Install PostgreSQL if not already installed
   - Create a database user and database
   - Run the schema setup:
     ```bash
     npm run setup-db
     ```

3. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Update the database credentials and other settings

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires authentication)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/category/:category` - Get products by category

### Orders
- `POST /api/orders` - Create new order (requires authentication)
- `GET /api/orders` - Get user's orders (requires authentication)
- `GET /api/orders/:id` - Get order by ID (requires authentication)
- `PUT /api/orders/:id/status` - Update order status

## Database Schema

The application uses PostgreSQL with the following main tables:
- `users` - User accounts
- `products` - Product catalog
- `orders` - Order records
- `order_items` - Individual items in orders

## Environment Variables

- `DB_HOST` - PostgreSQL host
- `DB_PORT` - PostgreSQL port
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT signing secret
- `SESSION_SECRET` - Session secret
- `PORT` - Server port
- `FRONTEND_URL` - Frontend application URL

## Development

- Use `npm run dev` for development with auto-restart
- Use `npm start` for production
- Database schema is in `database/schema.sql`