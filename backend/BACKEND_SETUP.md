# Backend Setup - Quick Start Guide

## Project Overview

A complete Node.js/Express backend for a MERN todo application with:
- ✅ User authentication (registration & login)
- ✅ JWT-based session management
- ✅ Role-based access control (User & Admin)
- ✅ Complete CRUD operations for todos
- ✅ Secure password hashing with bcryptjs
- ✅ MongoDB integration with Mongoose
- ✅ Input validation & error handling
- ✅ CORS protection

## Prerequisites

- Node.js (v14+) and npm installed
- MongoDB running locally or a MongoDB Atlas connection string
- Basic understanding of REST APIs and JWT

## Initial Setup

### 1. Environment Configuration
Create a `.env` file from the template:
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-todo
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server

**Development** (with auto-reload):
```bash
npm run dev
```

**Production**:
```bash
npm start
```

The server will start on the configured PORT (default: 5000).

## API Testing

Use Postman, Insomnia, or cURL to test the endpoints.

### Example: Registration
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "username": "john_doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Example: Create Todo
Use the returned token for authenticated requests:
```bash
POST http://localhost:5000/api/todos
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "category": "Non-Urgent",
  "dueDate": "2026-02-15"
}
```

## Key Features

### 1. Authentication Routes
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### 2. Todo Management
- `POST /api/todos` - Create todo
- `GET /api/todos` - List todos (own or all if admin)
- `GET /api/todos/:id` - Get single todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### 3. Admin Functions
- `GET /api/admin/users` - List all users
- `GET /api/admin/todos` - List all todos
- `PATCH /api/admin/users/:userId/role` - Update user role
- `GET /api/admin/stats` - Dashboard statistics

## Security Features

1. **Password Security**: Bcryptjs hashing with salt rounds
2. **JWT Tokens**: 7-day expiration
3. **Role-Based Control**: User and Admin roles with middleware protection
4. **Input Validation**: Express-validator for all inputs
5. **CORS Protection**: Configurable cross-origin access
6. **Error Handling**: Comprehensive error responses with appropriate status codes

## Database Indexes

Indexes are automatically created for:
- `users.email` - Email lookups
- `users.username` - Username lookups
- `todos.user` - User's todos
- `todos.createdAt` - Sorting by creation date

## Project Structure

```
src/
├── config/
│   ├── database.js        (MongoDB connection)
│   └── environment.js     (Environment variables)
├── models/
│   ├── User.js            (User schema with password hashing)
│   └── Todo.js            (Todo schema with validation)
├── controllers/
│   ├── authController.js  (Registration & login logic)
│   ├── todoController.js  (CRUD operation logic)
│   └── adminController.js (Admin operations)
├── routes/
│   ├── authRoutes.js      (Auth endpoints)
│   ├── todoRoutes.js      (Todo endpoints)
│   └── adminRoutes.js     (Admin endpoints)
├── middleware/
│   ├── authMiddleware.js  (JWT verification)
│   └── roleMiddleware.js  (Role-based authorization)
├── utils/
│   ├── validators.js      (Input validation rules)
│   └── errorHandler.js    (Error handling)
└── server.js              (Main application)
```

## Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": "Additional details (if applicable)"
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Validation error
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not found
- `500` - Server error

## Next Steps

1. Set up MongoDB connection
2. Copy `.env.example` to `.env` and configure
3. Run `npm start` or `npm run dev`
4. Test endpoints with Postman/Insomnia
5. Create the frontend React application
6. Connect frontend to these API endpoints

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas connection string in `.env`

### Port Already in Use
- Change `PORT` in `.env` to an available port
- Or kill the process: `lsof -ti:5000 | xargs kill -9` (macOS/Linux)

### JWT Token Issues
- Ensure `JWT_SECRET` is set in `.env`
- Token expires after 7 days - user needs to login again
- Check token format in Authorization header: `Bearer <token>`

## Additional Resources

- [Express Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Introduction](https://jwt.io/introduction)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/core/best-practices/)

---

Your backend is now ready! Continue with frontend setup or database configuration as needed.
