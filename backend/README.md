# MERN Todo App - Backend

A production-ready Node.js/Express backend for a full-stack todo application with authentication, authorization, and role-based access control.

## Features

- **User Authentication**: Registration and login with JWT tokens
- **Role-Based Access Control (RBAC)**: User and Admin roles
- **Todo Management**: CRUD operations with ownership verification
- **Security**:
  - Password hashing with bcryptjs
  - JWT-based session management
  - Input validation and sanitization
  - CORS protection
- **Database**: MongoDB with Mongoose ODM
- **Error Handling**: Comprehensive error handling and validation

## Project Structure

```
src/
├── config/          # Database and environment configuration
├── models/          # Mongoose schemas (User, Todo)
├── controllers/     # Business logic (auth, todos, admin)
├── routes/          # API route definitions
├── middleware/      # Authentication and authorization
├── utils/           # Validators and error handlers
└── server.js        # Main application entry point
```

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Configure your environment variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-todo
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (authenticated)

### Todos (`/api/todos`)
- `POST /` - Create todo (authenticated)
- `GET /` - Get todos (users: own, admins: all)
- `GET /:id` - Get single todo
- `PUT /:id` - Update todo
- `DELETE /:id` - Delete todo

### Admin (`/api/admin`)
- `GET /users` - List all users
- `GET /todos` - List all todos
- `PATCH /users/:userId/role` - Update user role
- `GET /stats` - Get dashboard statistics

## Database Models

### User
```javascript
{
  username: String (unique, min 3 characters),
  email: String (unique, valid format),
  password: String (hashed, min 8 characters),
  role: String (enum: "user", "admin") - default: "user",
  timestamps: true
}
```

### Todo
```javascript
{
  title: String (required, max 100 characters),
  description: String (optional, max 500 characters),
  dueDate: Date (optional),
  category: String (enum: "Urgent", "Non-Urgent") - default: "Non-Urgent",
  completed: Boolean - default: false,
  user: ObjectId (reference to User),
  timestamps: true
}
```

## Authentication

The API uses JWT (JSON Web Token) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Authorization

- **User Role**: Can only access/modify their own todos
- **Admin Role**: Can access and modify all todos and users

## Error Responses

All errors follow a consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": "Additional error details (if applicable)"
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Server Error

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT handling
- **bcryptjs**: Password hashing
- **express-validator**: Input validation
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management

## Development Dependencies

- **nodemon**: Auto-reload on file changes
- **jest**: Testing framework

## Testing

```bash
npm test
```

## Future Enhancements

- Email verification for registration
- Password reset functionality
- Todo sharing and collaboration features
- Advanced filtering and sorting
- Rate limiting
- API documentation (Swagger/OpenAPI)

## License

ISC

## Author

MERN Todo App Team
