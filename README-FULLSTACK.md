## 🚀 Full-Stack Next.js Martech Panel

### Architecture Overview

This is a complete full-stack marketing technology panel built with:

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, TypeORM, MySQL
- **Authentication**: JWT, bcryptjs
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── campaigns/     # Campaign management
│   │   └── contacts/      # Contact management
│   └── (pages)/          # Page components
├── components/           # Reusable UI components
│   ├── layout/          # Layout components
│   └── ui/              # Base UI components
├── database/            # Database configuration
├── entities/            # TypeORM entities (models)
├── services/            # Business logic layer
├── middleware/          # Authentication middleware
├── utils/              # Utility functions
├── contexts/           # React contexts
└── hooks/             # Custom React hooks
```

### 🗄️ Database Setup

1. **Configure your MySQL database** in `.env.local`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=martech_panel
```

2. **Create the database**:
```sql
CREATE DATABASE martech_panel;
```

3. **The tables will be created automatically** when you first run the application in development mode.

### 🔧 API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### Campaigns  
- `GET /api/campaigns` - Get campaigns
- `POST /api/campaigns` - Create campaign

#### Contacts
- `GET /api/contacts` - Get contacts  
- `POST /api/contacts` - Create contact

#### Database Test
- `GET /api/test-db` - Test database connection

### 🎯 Key Features

1. **Full TypeScript Support** with TypeORM decorators
2. **Responsive Design** with mobile-first approach
3. **Authentication System** with JWT tokens
4. **Service Layer Pattern** for clean architecture
5. **API Utilities** for frontend-backend communication
6. **Error Handling** throughout the application
7. **Database Migrations** support

### 🚦 Getting Started

1. **Install dependencies** (already done):
```bash
npm install
```

2. **Configure environment variables**:
Update `.env.local` with your MySQL credentials

3. **Run the development server**:
```bash
npm run dev
```

4. **Test database connection**:
Visit `http://localhost:3000/api/test-db`

### 📱 Responsive Features

- **Mobile Navigation**: Collapsible sidebar with overlay
- **Responsive Grid**: Automatic column adjustment
- **Touch-friendly**: Optimized for mobile interactions
- **Breakpoint Utilities**: Custom responsive hooks

### 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:sync` - Sync database schema
- `npm run db:drop` - Drop database schema

### 🔐 Authentication Flow

1. Register/Login through API endpoints
2. Receive JWT token
3. Store token in localStorage
4. Include token in subsequent API requests
5. Middleware validates tokens on protected routes

Your application is now a full-stack solution ready for production deployment!
