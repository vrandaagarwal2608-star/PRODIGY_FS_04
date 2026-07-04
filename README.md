# SecAuth - Secure User Authentication System

A production-ready, enterprise-grade authentication system built with modern security standards and clean architecture.

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite
- TailwindCSS
- React Router
- React Hook Form + Zod
- Zustand (State Management)
- Framer Motion
- Axios

### Backend
- Node.js with Express and TypeScript
- MongoDB with Mongoose
- JWT Authentication
- bcrypt
- Helmet, CORS, Rate Limiting
- Nodemailer

### Infrastructure
- Docker & Docker Compose
- Environment Variables

## Features

### Authentication
- User Registration with Email Verification
- Secure Login with Remember Me
- Logout with Session Clearance
- JWT Access & Refresh Tokens
- Token Rotation
- Password Reset via Email

### Security
- Password Hashing (bcrypt)
- HTTP Only Cookies
- Secure & SameSite Cookies
- CSRF Protection
完整性保护 Helmet Security Headers
- CORS Configuration
- Input Validation (express-validator + Zod)
- XSS Protection
- NoSQL Injection Protection
- Rate Limiting (Brute Force Protection)
- Token Revocation

### Authorization
- Role-Based Access Control (RBAC)
- Admin & User Roles
- Protected Routes

### UI/UX
- Modern SaaS Design
- Responsive Layout
- Light/Dark Theme Support
- Animated Transitions
- Toast Notifications
- Password Strength Meter
- Loading Skeletons

## Project Structure

```
SecAuth/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/    # Reusable Components (ProtectedRoute)
│   │   │   ├── forms/     # Form Components
│   │   │   ├── layout/    # Layout Components
│   │   │   └── ui/        # UI Components
│   │   ├── pages/         # Page Components
│   │   ├── hooks/         # Custom Hooks
│   │   ├── store/         # Zustand Stores
│   │   ├── services/      # API Services (Axios)
│   │   ├── utils/         # Utility Functions
│   │   └── types/         # TypeScript Types
│   ├── public/
│   ├── index.html
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── src/
│   │   ├── controllers/   # Route Controllers
│   │   ├── models/        # Mongoose Models
│   │   ├── routes/        # API Routes
│   │   ├── middleware/    # Middleware (Auth, Validation, Rate Limiting, Errors)
│   │   ├── config/        # Configuration Files
│   │   ├── utils/         # Utility Functions (Tokens, Email, Crypto)
│   │   └── types/         # TypeScript Types
│   └── package.json
│
├── docker-compose.yml      # Docker Compose Configuration
└── README.md               # Project Documentation
```
## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login existing user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/forgot-password` | Request password reset |
| POST | `/api/auth/reset-password` | Reset password with token |
| POST | `/api/auth/verify-email` | Verify email address |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/profile` | Update user profile |
| PUT | `/api/user/change-password` | Change password |
| DELETE | `/api/user/delete-account` | Delete user account |
| POST | `/api/user/avatar` | Upload avatar |

## Installation Guide

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Docker (optional)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd SecAuth
```

### 2. Environment Variables
Create a `.env` file in the root directory and configure your environment variables.

### 3. Install Dependencies
```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 4. Run the Application
```bash
# Run with Docker Compose (Recommended)
docker-compose up -d

# Or run manually:
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Backend
cd server && npm run dev

# Terminal 3: Start Frontend
cd client && npm run dev
```

## Deployment

### Backend (Render)
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the root directory to `server`
4. Add environment variables
5. Deploy

### Frontend (Vercel)
1. Create a new project on Vercel
2. Connect your repository
3. Set the framework to Vite
4. Add environment variables
5. Deploy

### Database (MongoDB Atlas)
1. Create a new cluster
2. Whitelist all IPs or your server IP
3. Create a database user
4. Get the connection string
5. Add to your `.env` file
