# Node.js Express Backend Server

A comprehensive backend application built with **Node.js** and **Express.js**, demonstrating modern RESTful API development practices with MongoDB integration, JWT authentication, and role-based access control.

## Overview

This project showcases a production-ready backend server implementation, progressing from fundamental server concepts to building scalable web applications with Express.js. It serves as an excellent learning resource for understanding enterprise-level backend architecture.

## 🎯 Key Features

- **Express.js Framework** - Lightweight, flexible web application framework
- **MongoDB Integration** - Mongoose ODM for database operations
- **JWT Authentication** - Secure token-based authentication system
- **Role-Based Access Control (RBAC)** - Fine-grained permission management
- **CORS Configuration** - Secure cross-origin resource sharing
- **Request Logging** - Comprehensive request and error logging
- **Password Security** - Bcrypt-based password hashing
- **Refresh Token Management** - Long-lived session support
- **Error Handling** - Centralized error handling middleware
- **RESTful API Design** - Standard HTTP methods and status codes

## 🚀 Technology Stack

| Technology    | Version | Purpose                   |
| ------------- | ------- | ------------------------- |
| Node.js       | Latest  | JavaScript runtime        |
| Express.js    | ^5.2.1  | Web framework             |
| MongoDB       | -       | NoSQL database            |
| Mongoose      | ^9.9.4  | MongoDB ODM               |
| JWT           | ^9.0.3  | Authentication            |
| Bcrypt        | ^6.0.0  | Password hashing          |
| CORS          | ^2.8.6  | Cross-origin requests     |
| Cookie Parser | ^1.4.7  | Cookie management         |
| dotenv        | ^17.4.2 | Environment configuration |
| date-fns      | ^4.4.0  | Date utilities            |
| UUID          | ^14.0.1 | Unique identifiers        |
| Nodemon       | ^3.1.14 | Development auto-reload   |

## 📋 Project Structure

```
├── config/                 # Configuration files
│   ├── allowedOrigins.js   # CORS whitelist
│   ├── corsOptions.js      # CORS middleware setup
│   ├── dbConn.js           # MongoDB connection
│   └── role_lists.js       # Role definitions
├── controllers/            # Business logic handlers
│   ├── authController.js   # Authentication logic
│   ├── employeesController.js  # Employee CRUD operations
│   ├── logoutController.js # Logout logic
│   ├── refreshTokenController.js # Token refresh
│   └── registerController.js # User registration
├── middleware/             # Custom middleware functions
│   ├── credentials.js      # Credentials handling
│   ├── errorHandler.js     # Global error handler
│   ├── logEvents.js        # Request/error logging
│   ├── verifyJWT.js        # JWT verification
│   └── verifyRoles.js      # Role authorization
├── model/                  # Data models
│   ├── User.js             # User schema
│   ├── Employee.js         # Employee schema
│   ├── users.json          # User data store
│   └── employees.json      # Employee data store
├── routes/                 # API route definitions
│   ├── auth.js             # Authentication routes
│   ├── logout.js           # Logout routes
│   ├── refresh.js          # Token refresh routes
│   ├── register.js         # Registration routes
│   ├── root.js             # Root/home routes
│   ├── subdir.js           # Subdirectory routes
│   └── api/
│       └── employees.js    # Employee API routes
├── public/                 # Static assets
│   ├── css/                # Stylesheets
│   └── img/                # Images
├── views/                  # HTML templates
│   ├── 404.html           # Error page
│   ├── about.html         # About page
│   ├── index.html         # Home page
│   └── subdir/            # Subdirectory pages
├── logs/                   # Application logs
│   ├── errorLogs.txt      # Error logs
│   └── reqLog.txt         # Request logs
├── server.js              # Application entry point
├── .env                   # Environment variables
├── package.json           # Project metadata and dependencies
└── README.md             # This file
```

## 🔧 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB instance (local or cloud)

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/binin-stha/nodejs-server-from-scratch.git
   cd nodejs-server-from-scratch
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:

   ```env
   DATABASE_URI=mongodb://localhost:27017/your_database_name
   PORT=3500
   ACCESS_TOKEN_SECRET=your_access_token_secret_here
   REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```
   The server will be available at `http://localhost:3500`

## 📖 API Endpoints

### Authentication

| Method | Endpoint    | Description          |
| ------ | ----------- | -------------------- |
| POST   | `/register` | Register a new user  |
| POST   | `/auth`     | User login           |
| POST   | `/refresh`  | Refresh access token |
| POST   | `/logout`   | User logout          |

### Employees (Protected Routes)

| Method | Endpoint     | Description         |
| ------ | ------------ | ------------------- |
| GET    | `/employees` | Get all employees   |
| POST   | `/employees` | Create new employee |
| PATCH  | `/employees` | Update employee     |
| DELETE | `/employees` | Delete employee     |

### Public Routes

| Method | Endpoint  | Description       |
| ------ | --------- | ----------------- |
| GET    | `/`       | Home page         |
| GET    | `/subdir` | Subdirectory page |
| GET    | `/about`  | About page        |

## 🔐 Authentication Flow

1. **User Registration**: Create account via `/register` endpoint
2. **User Login**: Authenticate via `/auth` endpoint
   - Returns `accessToken` (short-lived, ~50s)
   - Returns `refreshToken` (long-lived, ~24h)
3. **Protected Routes**: Include `Authorization: Bearer <accessToken>` header
4. **Token Refresh**: Use `refreshToken` at `/refresh` endpoint to get new `accessToken`
5. **Logout**: Clear tokens via `/logout` endpoint

## 🎛️ Middleware Overview

| Middleware             | Purpose                               |
| ---------------------- | ------------------------------------- |
| `logger`               | Logs all incoming requests and errors |
| `credentials`          | Handles credential headers            |
| `cors`                 | Manages cross-origin requests         |
| `express.json()`       | Parses JSON request bodies            |
| `express.urlencoded()` | Parses form data                      |
| `cookieParser()`       | Parses cookies                        |
| `verifyJWT`            | Validates JWT tokens                  |
| `verifyRoles`          | Checks user roles for authorization   |
| `errorHandler`         | Centralized error response handling   |

## 🔄 Development Workflow

### Available Commands

```bash
# Start production server
npm start

# Start development server with auto-reload
npm run dev
```

### Key Development Practices

- **Environment Separation**: Different configurations for development and production
- **Error Logging**: Comprehensive logging to `logs/` directory
- **Request Logging**: Track all HTTP requests and responses
- **CORS Whitelist**: Secure origin validation in `config/allowedOrigins.js`
- **Role-Based Access**: Fine-grained permission control via `middleware/verifyRoles.js`

## 📝 Logging

Application logs are stored in the `logs/` directory:

- **reqLog.txt** - Records all incoming HTTP requests
- **errorLogs.txt** - Records all application errors and exceptions

Logs use timestamps and include detailed information for debugging and monitoring.

## 🛡️ Security Features

- **Password Hashing**: Bcrypt with salt rounds for secure password storage
- **JWT Authentication**: Stateless authentication with token-based approach
- **CORS Protection**: Whitelist-based origin validation
- **Role-Based Access Control**: Granular permission management
- **Environment Secrets**: Sensitive data stored in `.env` file
- **HTTP-only Cookies**: Secure cookie handling via cookie-parser

## 🧪 Testing Recommendations

Use tools like **Postman** or **REST Client** to test API endpoints:

1. Register a new user at `POST /register`
2. Login with credentials at `POST /auth`
3. Use the returned `accessToken` in Authorization header
4. Access protected routes with the token
5. Use `refreshToken` to obtain new access tokens

## 📚 Learning Outcomes

This project demonstrates:

- Setting up and configuring Express.js servers
- MongoDB integration and Mongoose ODM usage
- JWT-based authentication implementation
- Role-based authorization patterns
- Middleware architecture and custom middleware creation
- Error handling and logging strategies
- RESTful API design principles
- CORS and security best practices
- Environment configuration management

## 🚦 Startup Sequence

1. Load environment variables from `.env`
2. Establish MongoDB connection via Mongoose
3. Log "Connected to MongoDB" upon successful connection
4. Initialize Express app with middleware stack
5. Register all API routes
6. Set up global error handler
7. Listen on configured PORT (default: 3500)

## 📦 Dependencies

- **Production Dependencies**: Express, Mongoose, JWT, Bcrypt, CORS
- **Development Dependencies**: Nodemon

Run `npm install` to install all dependencies from `package.json`.

## 📄 License

ISC License - See package.json for details

## 🔗 Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT Introduction](https://jwt.io/)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## 📧 Support

For issues or questions, please refer to the [GitHub Issues](https://github.com/binin-stha/nodejs-server-from-scratch/issues) page.

---

**Last Updated**: August 28, 2026  
**Version**: 1.0.0
