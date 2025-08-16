# CreateNepal

A platform connecting businesses with content creators in Nepal.

## 🚀 Features

- **Business Accounts**
  - Find and collaborate with content creators
  - Manage campaigns and partnerships
  - Track performance metrics

- **Creator Accounts**
  - Showcase your portfolio
  - Connect with businesses
  - Manage collaborations

- **Secure Authentication**
  - Email/Password login
  - Social media login (Coming Soon)
  - JWT-based authentication
  - Role-based access control

## 🛠 Tech Stack

### Frontend
- Next.js 13+ (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form
- Framer Motion
- React Icons

### Backend
- Node.js with Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Bcrypt for password hashing

## 📁 Project Structure

```
createnepal/
├── backend/           # Express.js API server
│   ├── modules/       # Feature modules
│   ├── prisma/        # Database schema and migrations
│   └── server.ts      # Entry point
│
└── frontend/          # Next.js application
    ├── src/
    │   ├── app/       # App router pages
    │   ├── components/# Reusable components
    │   ├── lib/       # Utilities and API clients
    │   └── types/     # TypeScript type definitions
    └── public/        # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/anzanlfc/createnepal.git
   cd createnepal
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update .env with your database credentials
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.local.example .env.local
   # Update environment variables as needed
   ```

4. **Start development servers**
   ```bash
   # In backend directory
   npm run dev
   
   # In frontend directory (new terminal)
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 🔒 Authentication

The application uses JWT-based authentication with HTTP-only cookies for enhanced security.

### Key Security Features
- Password hashing with bcrypt
- JWT token expiration
- HTTP-only cookies
- CSRF protection
- CORS configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a merge request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

For any queries, please contact [rominyadavflat@gmail.com](mailto:rominyadavflat@gmail.com)
                                [anzanlfc@gmail.com](mailto:anzanlfc@gmail.com)
