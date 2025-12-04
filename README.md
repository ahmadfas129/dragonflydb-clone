# Dragonfly DB Clone - Production-Ready

A full-featured clone of dragonflydb.io built with Next.js 14, TypeScript, Tailwind CSS, and SQLite database.

## 🚀 Features

- ✅ **Next.js 14 App Router** with TypeScript
- ✅ **Complete Authentication System** with NextAuth.js
  - Login page with credentials provider
  - Signup page with validation
  - Protected dashboard page (requires authentication)
  - Secure password hashing with bcryptjs (10 rounds)
  - JWT-based session management
- ✅ **SQLite Database** with better-sqlite3
- ✅ **Beautiful UI** matching dragonflydb.io design
  - Tailwind CSS styling
  - Red/Orange Dragonfly color scheme
  - Modern gradient effects
- ✅ **Responsive Design** - Mobile, tablet, and desktop
- ✅ **Full Homepage Clone**
  - Navigation bar with authentication state
  - Hero section with gradient background
  - Performance at Scale feature cards
  - Free resources section
  - Comprehensive footer with social links
- ✅ **Protected Routes** with Next.js middleware
- ✅ **Modern Icons** with Lucide React

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```bash
   cd dragonflydb-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   
   The `.env.local` file is already created with default values. For production, update:
   ```
   NEXTAUTH_SECRET=your-production-secret-key
   NEXTAUTH_URL=https://your-domain.com
   DATABASE_URL=./database.db
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
dragonflydb-clone/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/    # NextAuth configuration
│   │   └── signup/                 # User registration endpoint
│   ├── dashboard/                  # Protected dashboard page
│   ├── login/                      # Login page
│   ├── signup/                     # Signup page
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Homepage
├── components/
│   ├── AuthProvider.tsx            # NextAuth session provider
│   ├── Features.tsx                # Features section
│   ├── Footer.tsx                  # Footer component
│   ├── Hero.tsx                    # Hero section
│   ├── Navbar.tsx                  # Navigation bar
│   └── Resources.tsx               # Resources section
├── lib/
│   ├── auth.ts                     # NextAuth configuration
│   └── db.ts                       # SQLite database setup
├── types/
│   └── next-auth.d.ts              # NextAuth type definitions
├── middleware.ts                   # Route protection middleware
├── .env.local                      # Environment variables
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🔐 Authentication Flow

1. **Sign Up:** Users create an account at `/signup`
   - Email and password validation
   - Password hashing with bcryptjs
   - User stored in SQLite database

2. **Login:** Users authenticate at `/login`
   - Credentials provider with NextAuth
   - JWT-based sessions

3. **Protected Routes:** Dashboard and profile pages require authentication
   - Middleware checks for valid session
   - Redirects to login if unauthenticated

## 🗄️ Database Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

The database is automatically initialized on first run with the users table.

## 🎨 Pages

- **/** - Homepage with full Dragonfly layout clone
  - Hero section with CTA buttons
  - Features section (Performance, Enterprise Grade, Cost Savings, Drop-In Replacement)
  - Resources section with free guides
- **/login** - User login page with credentials authentication
- **/signup** - User registration page with validation
- **/dashboard** - Protected dashboard (requires authentication)
  - User profile information
  - Account statistics
  - Sign out functionality
- **/admin** - Admin dashboard (requires admin role)
  - System statistics and metrics
  - Real-time activity monitoring
  - Cloud distribution overview
  - System health monitoring
  - **Admin Credentials:** `admin@dragonflydb.com` / `@Abc123456`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **NextAuth.js** - Authentication solution
- **Tailwind CSS** - Utility-first CSS framework
- **SQLite** - Lightweight database
- **better-sqlite3** - Synchronous SQLite3 bindings
- **bcryptjs** - Password hashing
- **Lucide React** - Modern icon library

## 🔒 Security Features

- Password hashing with bcryptjs (10 rounds)
- JWT-based session management
- Protected routes with middleware
- Environment variable configuration
- SQL injection prevention with prepared statements

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Laptop (1024px+)
- Tablet (768px+)
- Mobile (320px+)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm run start
   ```

## 📝 Notes

- The database file (`database.db`) is created automatically on first run
- Default environment variables are set in `.env.local`
- Change `NEXTAUTH_SECRET` for production use
- The design closely follows dragonflydb.io's structure and aesthetics

## 🤝 Contributing

This is a clone project for educational purposes. Feel free to modify and extend as needed.

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 🎯 Production Checklist

Before deploying to production:

- [ ] Update `NEXTAUTH_SECRET` with a secure random string
- [ ] Update `NEXTAUTH_URL` with your production domain
- [ ] Configure proper database backup strategy
- [ ] Set up SSL/TLS certificates
- [ ] Configure rate limiting for API routes
- [ ] Add proper logging and monitoring
- [ ] Test all authentication flows
- [ ] Review and update CORS settings if needed
- [ ] Add analytics (Google Analytics, Plausible, etc.)
- [ ] Configure CDN for static assets

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js 14 and TypeScript**
