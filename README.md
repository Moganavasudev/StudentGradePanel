# Student Grade Submission Panel

A web application for managing student grades with role-based access control.

## Features

### Staff Users
- Submit and edit student grades
- View all student grades
- Manage student records
- Secure authentication

### Students
- View their own grades only
- Grade statistics (GPA, average marks)
- Secure access to personal data

## Tech Stack

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing
- Express validation

**Frontend:**
- React 18
- Context API for state management
- Axios for API calls
- Responsive design

## Setup Instructions

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backEnd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start MongoDB service

4. Update `.env` file with your MongoDB URI and JWT secret

5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontEnd
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React app:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Grades (Protected)
- `POST /api/grades` - Submit grade (Staff only)
- `PUT /api/grades/:id` - Update grade (Staff only)
- `GET /api/grades` - Get all grades (Staff only)
- `GET /api/grades/student/:studentId?` - Get student grades

## Security Features

- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Students can only access their own data

## Usage

1. Register as either Staff or Student
2. Staff can submit/edit grades for any student
3. Students can only view their own grades
4. All operations require authentication