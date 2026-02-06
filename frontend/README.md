# MERN Todo App - Frontend

A beginner-friendly React frontend for a full-stack todo application with authentication and Tailwind CSS styling.

## Features

- 🔐 **Authentication** - User login and registration
- 📝 **Todo Management** - Create, edit, delete, and track todos
- ✅ **Todo Status** - Mark todos as completed/pending
- 🏷️ **Categorization** - Urgent and Non-Urgent categories
- 📅 **Due Dates** - Set and track todo deadlines
- 👤 **User Dashboard** - Personal todo list with filters
- 👨‍💼 **Admin Panel** - Admin dashboard with user and todo management
- 🎨 **Tailwind CSS** - Modern, responsive UI design

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── NavBar.jsx      # Navigation bar
│   ├── TodoForm.jsx    # Form to create/edit todos
│   ├── TodoItem.jsx    # Individual todo component
│   ├── TodoList.jsx    # List of todos
│   └── ProtectedRoute.jsx  # Route protection
├── pages/              # Page components
│   ├── Login.jsx       # Login page
│   ├── Register.jsx    # Registration page
│   ├── Dashboard.jsx   # Main todo dashboard
│   ├── Admin.jsx       # Admin dashboard
│   └── NotFound.jsx    # 404 page
├── context/            # React context
│   └── AuthContext.jsx # Authentication state
├── services/           # API calls
│   └── api.js          # Axios API client
├── utils/              # Utility functions
│   └── hooks.js        # Custom React hooks
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Tailwind CSS & custom styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Build for Production

```bash
npm run build
npm run preview
```

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## Key Components

### Pages

- **Login** - User authentication
- **Register** - New user registration
- **Dashboard** - Main todo management interface
  - Create new todos
  - View all todos with filters (all, pending, completed)
  - Edit existing todos
  - Delete todos
  - Mark todos as completed
- **Admin** - Admin-only features
  - View dashboard statistics
  - Manage all users and their roles
  - View all todos in the system

### Components

- **NavBar** - Navigation with login/logout
- **TodoForm** - Create and edit todos
- **TodoItem** - Display individual todo with actions
- **TodoList** - Display list of todos with sorting
- **ProtectedRoute** - Protect routes based on authentication

## API Integration

The frontend communicates with the backend at `http://localhost:5000/api`

### Authentication
- POST `/auth/register` - Register new user
- POST `/auth/login` - User login
- GET `/auth/me` - Get current user

### Todos
- GET `/todos` - Fetch user's todos
- POST `/todos` - Create new todo
- PUT `/todos/:id` - Update todo
- DELETE `/todos/:id` - Delete todo

### Admin
- GET `/admin/users` - List all users
- GET `/admin/todos` - List all todos
- PATCH `/admin/users/:id/role` - Update user role
- GET `/admin/stats` - Get dashboard statistics

## Styling

The app uses Tailwind CSS with custom utility classes:

- `.btn-primary` - Blue primary button
- `.btn-secondary` - Gray secondary button
- `.btn-danger` - Red danger button
- `.input-field` - Standard input styling
- `.card` - Card container with shadow
- `.container` - Responsive container

## Authentication Flow

1. User registers or logs in
2. Backend returns JWT token
3. Token stored in localStorage
4. Token automatically included in API requests
5. Protected routes check for valid token

## Environment Variables

Create a `.env` file (optional):
```
VITE_API_URL=http://localhost:5000/api
```

## Common Tasks

### Create a Todo
1. Fill in the TodoForm on the dashboard
2. Enter title (required)
3. Add description (optional)
4. Set due date (optional)
5. Select category (Urgent/Non-Urgent)
6. Click "Create Todo"

### Edit a Todo
1. Click "Edit" on any todo
2. Form will populate with existing data
3. Modify the fields
4. Click "Update Todo"

### Mark Todo as Done
- Click the checkbox next to the todo title

### Delete a Todo
- Click "Delete" button on the todo
- Confirm deletion

### Admin Tasks
1. Navigate to Admin panel (only visible for admins)
2. View dashboard statistics
3. Manage users (promote/demote roles)
4. View all todos in the system

## Troubleshooting

### Can't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in backend for port 3000

### Token issues
- Clear localStorage and log in again
- Check if token is being stored correctly

### Styles not loading
- Ensure Tailwind CSS is building correctly
- Check if `index.css` is imported in `main.jsx`

## Future Enhancements

- Todo sharing and collaboration
- Email notifications
- Advanced filtering and search
- Dark mode support
- Mobile app
- Real-time updates with WebSocket

## License

ISC

---

Start with the Dashboard page after logging in. Browse the code to understand how authentication, API calls, and component composition work!
