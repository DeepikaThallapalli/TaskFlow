# TaskFlow - MERN Stack Task Management Application

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js), demonstrating core web development concepts, authentication, and database operations.

## 📋 Features

- **User Authentication**: Secure JWT-based registration and login with bcrypt password hashing
- **Task Management (CRUD)**:
  - Create tasks with title, description, priority, and due date
  - Read/view all tasks or filter by status and priority
  - Update task details and status (pending/completed)
  - Delete tasks
- **Filtering & Organization**: Filter tasks by status (All, Pending, Completed) and High Priority
- **Visual Indicators**: Overdue task warnings, priority badges, and status colors
- **Dashboard Analytics**: Quick stats for total, pending, and completed tasks
- **Form Validation**: Both client-side and server-side validation using `express-validator`

## 🛠️ Technologies Used

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **JSON Web Tokens (JWT)**: Authentication
- **bcryptjs**: Password hashing
- **express-validator**: Request validation

### Frontend
- **React.js**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **date-fns**: Date manipulation and formatting
- **CSS3**: Custom styling with responsive design

## 🏗️ Architecture

```
taskflow/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers (auth, tasks)
│   ├── middleware/      # Auth verification middleware
│   ├── models/          # Mongoose schemas (User, Task)
│   ├── routes/          # API route definitions
│   ├── .env             # Environment variables
│   ├── package.json
│   └── server.js        # Server entry point
│
└── client/
    ├── public/
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── context/     # React Context for auth state
    │   ├── pages/       # Route pages (Login, Register, Dashboard)
    │   ├── services/    # API service calls
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running locally, or a MongoDB Atlas URI

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```
   MONGO_URI=mongodb://localhost:27017/taskflow
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   CLIENT_URL=http://localhost:3000
   ```
4. Start the server:
   ```bash
   npm run dev
   # or
   npm start
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user & return JWT token
- `GET /api/auth/me` - Get current user profile (Protected)

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user (Protected)
- `POST /api/tasks` - Create a new task (Protected)
- `GET /api/tasks/:id` - Get a specific task (Protected)
- `PUT /api/tasks/:id` - Update a task (Protected)
- `DELETE /api/tasks/:id` - Delete a task (Protected)

## 🤖 AI Development Experience (Code0 VS Code Extension)

During the development of TaskFlow, the **Code0** VS Code extension was used across multiple stages to accelerate development, ensure best practices, and improve code quality:

### Task 1: JWT Authentication Middleware Implementation
- **How Code0 Helped**: Code0 assisted in scaffolding the JWT verification middleware, recommending the extraction of tokens from custom headers (`x-auth-token`) and handling edge cases like expired or malformed tokens.
- **Independent Verification**: Verified the decoded payload structure against the User schema and wrote manual tests to ensure unauthorized requests properly receive 401 status codes.
- **Outcome**: A secure, reusable authentication middleware that protects all private routes.

### Task 2: MongoDB Schema Design with Mongoose Validations
- **How Code0 Helped**: Used Code0 to generate Mongoose schema definitions with built-in validators (regex for email matching, required fields, and enum constraints for task status/priority).
- **Independent Verification**: Tested schema constraints by sending invalid data via Postman to confirm validation errors trigger appropriate HTTP 400 responses.
- **Outcome**: Robust data models that enforce data integrity at the database layer.

### Task 3: React Auth Context & Protected Routes
- **How Code0 Helped**: Code0 suggested an idiomatic pattern for managing global authentication state using React Context and implementing private route wrappers.
- **Independent Verification**: Checked for race conditions during page reloads, ensuring the loading state properly prevents unauthorized redirects before token validation completes.
- **Outcome**: Seamless user experience with persistent authentication and secure route protection.

### Task 4: Error Handling & API Response Standardization
- **How Code0 Helped**: Prompted Code0 to refactor Express route handlers to use structured error responses with descriptive messages and proper HTTP status codes.
- **Independent Verification**: Reviewed all API error outputs to ensure sensitive information (like database stack traces) isn't leaked in production mode.
- **Outcome**: Consistent and predictable API responses for easier frontend consumption.

## ⚠️ Known Limitations
- Real-time updates via WebSockets are not implemented (relies on manual refresh or component re-fetch).
- File attachments for tasks are currently not supported.
- Pagination is not yet implemented for task lists (recommended for production scale).

## 📄 License
MIT License - feel free to use this project for your own learning!