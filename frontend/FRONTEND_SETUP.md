# Frontend Setup & Quick Start Guide

## ✅ Project Status

Your React + Tailwind CSS frontend is **fully set up** and ready to run!

### Project Structure
```
frontend/
├── src/
│   ├── components/       # ✓ Reusable UI components
│   ├── pages/            # ✓ Page components (Login, Register, Dashboard, Admin)
│   ├── context/          # ✓ React Context for authentication
│   ├── services/         # ✓ API integration with axios
│   ├── utils/            # ✓ Custom hooks (useAuth)
│   ├── App.jsx           # ✓ Main app with routing
│   ├── main.jsx          # ✓ Entry point
│   └── index.css         # ✓ Tailwind CSS styles
├── index.html            # ✓ HTML template
├── vite.config.js        # ✓ Vite configuration
├── tailwind.config.js    # ✓ Tailwind configuration
├── postcss.config.js     # ✓ PostCSS configuration
└── package.json          # ✓ Dependencies installed
```

## 🚀 Getting Started

### 1. Ensure Backend is Running
Before starting the frontend, make sure the backend server is running:
```bash
cd d:\excellence\backend
npm run dev
```
Backend should be on: `http://localhost:5000`

### 2. Start Frontend Development Server
```bash
cd d:\excellence\frontend
npm run dev
```
Frontend will start on: `http://localhost:3000`

### 3. Open in Browser
- Navigate to `http://localhost:3000`
- You'll see the login page

## 📱 Available Pages & Features

### Public Routes (No Login Required)
- **`/login`** - Login with email/username and password
- **`/register`** - Create new account

### Protected Routes (Login Required)
- **`/`** (Dashboard) - Main todo management page
  - Create new todos
  - View todos with filters (All, Pending, Completed)
  - Edit todos
  - Delete todos
  - Mark todos as complete

### Admin Routes (Admin Login Required)
- **`/admin`** - Admin dashboard
  - View statistics (total users, todos, etc.)
  - Manage users (promote/demote roles)
  - View all todos in system

## 🎨 Component Overview

### Components (reusable UI elements)

**NavBar.jsx**
- Navigation with logo
- Shows username when logged in
- Login/Sign up buttons when not logged in
- Admin link for admin users
- Logout button

**TodoForm.jsx**
- Create new todos
- Edit existing todos
- Fields: Title (required), Description, Due Date, Category
- Validation included

**TodoItem.jsx**
- Display individual todo
- Checkbox to mark complete
- Edit and Delete buttons
- Shows category and due date
- Highlights overdue todos in red

**TodoList.jsx**
- Displays list of todos
- Sorts by completion status and due date
- Shows "No todos" message when empty
- Integrates TodoItem components

**ProtectedRoute.jsx**
- Prevents unauthorized access
- Checks for valid authentication
- Redirects to login if not authenticated
- Supports role-based access (admin only)

### Pages (full page components)

**Login.jsx**
- Email/username and password fields
- Form validation
- Error message display
- Link to register page
- Sets token in localStorage on success

**Register.jsx**
- Username, email, password fields
- Password confirmation check
- Password strength validation (min 8 chars)
- Error handling
- Link to login page

**Dashboard.jsx**
- Main todo management interface
- Create new todos with TodoForm
- Display todos with TodoList
- Edit mode for todos
- Filter buttons (All, Pending, Completed)
- Delete confirmation dialog

**Admin.jsx**
- Dashboard statistics cards
- Tabs for Stats, Users, Todos
- Users table with role management
- Promote/Demote user roles
- Todo list with user information

**NotFound.jsx**
- 404 error page
- Link back to home

## 🔑 Key Features Explained

### Authentication Flow
1. User registers/logs in
2. Backend returns JWT token
3. Token saved to `localStorage`
4. Token automatically sent with API requests (via axios interceptor)
5. Protected routes check token validity

### Context (AuthContext.jsx)
- Manages global authentication state
- `user` - Current logged-in user
- `loading` - Loading state
- `error` - Error messages
- `register()` - Register new user
- `login()` - Login existing user
- `logout()` - Logout and clear token

### Custom Hook (useAuth)
Used in components:
```javascript
const { user, loading, error, register, login, logout } = useAuth();
```

### API Service (api.js)
Auto-includes authorization token in all requests:
```javascript
// Auth
authService.register(data)
authService.login(data)
authService.getCurrentUser()

// Todos
todoService.getTodos()
todoService.createTodo(data)
todoService.updateTodo(id, data)
todoService.deleteTodo(id)

// Admin
adminService.getAllUsers()
adminService.getAllTodos()
adminService.updateUserRole(userId, role)
adminService.getDashboardStats()
```

## 🎯 Quick User Guide

### First Time Setup
1. **Register** - Click "Sign Up" and create an account
2. **Login** - Use credentials to log in
3. **Dashboard** - You're now on your personal dashboard

### Using the Todo App

**Create a Todo:**
1. Fill in "Title" (required)
2. Add "Description" (optional)
3. Set "Due Date" (optional)
4. Choose "Category" (Urgent or Non-Urgent)
5. Click "Create Todo"

**Manage Todos:**
- ✓ **Mark Complete** - Click checkbox next to title
- ✏️ **Edit** - Click "Edit" and modify form
- 🗑️ **Delete** - Click "Delete" and confirm
- 🔍 **Filter** - Use tabs to filter (All, Pending, Completed)

**Admin Features (if you're an admin):**
1. Click "Admin" in navigation
2. View stats, manage users, browse all todos
3. Promote/Demote users between roles

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check code quality (ESLint)
npm run lint
```

## 📁 File Organization Tips

**For Beginners:**
- Components are in `src/components/` 
- Pages are in `src/pages/`
- API calls in `src/services/api.js`
- Authentication logic in `src/context/AuthContext.jsx`
- Styles/Utilities in `src/index.css` and Tailwind config

**Styling:**
- Tailwind CSS classes directly in JSX
- Common patterns in `src/index.css`
- Customize colors/spacing in `tailwind.config.js`

## 🔗 API Connection

Frontend automatically connects to backend at:
```
http://localhost:5000/api
```

This is configured in:
- `src/services/api.js` - Base URL
- `vite.config.js` - Proxy settings

## ⚠️ Common Issues

### Error: Cannot find module 'react-router-dom'
**Solution:** Run `npm install`

### "Failed to fetch todos" error
**Solution:** Ensure backend is running on port 5000

### Login not working
**Solution:** 
- Check backend is running
- Verify credentials are correct
- Check browser console for errors (F12)

### Styles not visible
**Solution:**
- Ensure `index.css` is imported in `main.jsx`
- Check Tailwind CSS is configured in `tailwind.config.js`

## 📚 Learning Resources for Beginners

**React:**
- Learn about components, props, hooks
- useContext for state management
- useEffect for side effects

**React Router:**
- Route protection with ProtectedRoute
- Navigation between pages
- Dynamic routing with parameters

**Axios:**
- HTTP requests (GET, POST, PUT, DELETE)
- Request/response interceptors
- Error handling

**Tailwind CSS:**
- Utility-first CSS framework
- Responsive design with breakpoints (md:, lg:, etc.)
- Custom component classes

## 🎓 Code Walkthrough

**Example: Creating a Todo**

1. User fills form in `TodoForm.jsx`
2. Form submitted → `handleCreateOrUpdate()` in `Dashboard.jsx`
3. API call: `todoService.createTodo(formData)` 
4. Axios automatically adds token header
5. Backend validates and saves
6. Response received → update `todos` state
7. UI re-renders with new todo

**Example: Protected Route**

1. User navigates to `/` (Dashboard)
2. `ProtectedRoute` component checks:
   - Is user authenticated? (check localStorage token)
   - Is user authorized? (check role)
3. If ✓ - Show Dashboard
4. If ✗ - Redirect to `/login`

## ✨ What You Can Customize

- **Colors** - Edit `tailwind.config.js`
- **Layout** - Modify component JSX
- **Form Fields** - Update `TodoForm.jsx`
- **API URLs** - Change in `vite.config.js`
- **Validation Rules** - Update in components

## 🚀 Next Steps

1. Start the backend: `npm run dev` (in backend folder)
2. Start the frontend: `npm run dev` (in frontend folder)
3. Open browser: `http://localhost:3000`
4. Register a new account
5. Create your first todo!
6. Explore the admin panel if you want

## 📞 Support Tips

- Check browser console (F12) for errors
- Check network tab to see API requests/responses
- Review `README.md` for detailed documentation
- Check backend logs for server errors
- Ensure ports 3000 (frontend) and 5000 (backend) are available

---

**You're all set! The frontend is ready to go. Just make sure the backend is running, then enjoy building with React!** 🎉
