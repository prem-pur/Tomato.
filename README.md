# Food Delivery Platform

A full-stack MERN application for food ordering and delivery management with customer and admin interfaces.

## Overview

Production-ready food delivery platform featuring user authentication, menu browsing, cart management, order processing with Stripe payment integration, and comprehensive admin dashboard for order and inventory management.

## Technology Stack

**Frontend**: React 19, React Router, Axios, Vite  
**Admin**: React 19, Vite  
**Backend**: Node.js, Express 5, MongoDB, Mongoose, JWT, Stripe  
**Tools**: Nodemon, Multer, bcrypt

## Quick Start

### Prerequisites
- Node.js v18+
- MongoDB instance
- Stripe account

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd food-delivery
```

2. Backend setup
```bash
cd backend
npm install
```

Create `.env`:
```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/food-del
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=sk_test_xxxx
PORT=4000
```

3. Frontend setup
```bash
cd ../frontend
npm install
```

4. Admin setup
```bash
cd ../admin
npm install
```

## Running the Application

**Backend** (runs on port 4000):
```bash
cd backend && npm run server
```

**Frontend** (runs on port 5173):
```bash
cd frontend && npm run dev
```

**Admin** (runs on port 5174):
```bash
cd admin && npm run dev
```

## Project Structure

```
├── frontend/          # Customer React app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── assets/
│   └── package.json
├── admin/            # Admin React dashboard
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── assets/
│   └── package.json
├── backend/          # Express API
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
└── README.md
```

## Core Features

**User Management**: Registration, login, JWT authentication  
**Food Catalog**: Browse by category, search functionality  
**Shopping**: Add to cart, manage quantities, persistent storage  
**Checkout**: Address entry, payment via Stripe  
**Orders**: Place orders, track status, view history  
**Admin Panel**: Manage menu items, process orders, update status  

## API Endpoints

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/user/register` | No | User registration |
| POST | `/api/user/login` | No | User login |
| GET | `/api/food/list` | No | Get all foods |
| POST | `/api/food/add` | Yes | Add food (admin) |
| POST | `/api/cart/add` | Yes | Add to cart |
| POST | `/api/cart/get` | Yes | Get cart |
| POST | `/api/order/place` | Yes | Place order |
| POST | `/api/order/userorders` | Yes | Get user orders |
| POST | `/api/order/list` | Yes | Get all orders (admin) |
| POST | `/api/order/status` | Yes | Update order status |
| POST | `/api/order/verify` | Yes | Verify payment |

## Configuration

### Environment Variables

Create `.env` in backend:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
PORT=4000
NODE_ENV=development
```

### Frontend Configuration

Update API URL in `frontend/src/context/StoreContext.jsx`:
```javascript
const url = "http://localhost:4000"
```

## Common Issues

**MongoDB Connection Error**  
Ensure connection string is correct and IP is whitelisted in MongoDB Atlas

**Port Already in Use**  
```bash
# Windows
netstat -ano | findstr :4000 && taskkill /PID <PID> /F

# Mac/Linux
lsof -i :4000 && kill -9 <PID>
```

**CORS Errors**  
Verify backend CORS configuration and frontend API URL match

## Deployment

**Backend**: Deploy to Heroku, Railway, or Render  
**Frontend**: Deploy to Vercel or Netlify using `npm run build`

## Security

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Environment variable management
- Input validation
- Secure payment handling with Stripe

## License

MIT License - See LICENSE file for details

## Contact

For issues and questions, please open a GitHub issue or contact the development team.

