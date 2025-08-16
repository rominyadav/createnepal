# CreateNepal Backend

Backend API for the CreateNepal platform, built with Node.js, Express, and Prisma.

## 🚀 Features

- **RESTful API**
- **Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Business/Creator)
  - Secure password hashing with bcrypt
- **Database**
  - PostgreSQL with Prisma ORM
  - Database migrations
  - Data validation

## 🛠 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **Validation**: Express Validator
- **Environment**: dotenv

## 📁 Project Structure

```
backend/
├── modules/           # Feature modules
│   └── auth/          # Authentication module
│       ├── controller.ts  # Request handlers
│       ├── service.ts     # Business logic
│       ├── routes.ts      # API routes
│       └── types.ts       # Type definitions
├── prisma/            # Database schema and migrations
│   └── schema.prisma  # Prisma schema
├── middleware/        # Express middleware
├── utils/             # Utility functions
├── .env.example       # Environment variables example
├── package.json
├── tsconfig.json
└── server.ts          # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- PostgreSQL 14+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/anzanlfc/createnepal.git
   cd createnepal/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your database credentials and JWT secret.

4. **Database setup**
   ```bash
   # Run database migrations
   npx prisma migrate dev
   
   # Generate Prisma Client
   npx prisma generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```
   The server will be available at `http://localhost:3001`

## 🔒 Authentication

The API uses JWT for authentication. Include the token in the `Authorization` header for protected routes.

### Available Endpoints

#### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

#### Users
- `GET /api/users/me` - Get current user profile (protected)
- `PUT /api/users/me` - Update user profile (protected)

## Environment Variables

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/createnepal?schema=public"

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1h

# CORS
FRONTEND_URL=http://localhost:3000
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🤝 Contributing

1. Create a new branch for your feature
2. Commit your changes
3. Push to the branch
4. Create a new merge request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](../LICENSE) file for details.
