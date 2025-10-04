## SIA Health Meal Planner Tool

## Overview

The SIA Health Meal Planner Tool is a comprehensive web application designed to help health professionals create personalized meal plans for their clients. The application provides an intuitive interface for managing clients, creating and customizing meal plans, and tracking client progress.

## Tech Stack

### Frontend
- **Framework**: React v19 with TypeScript
- **Build Tool**: Vite
- **UI Components**: Custom components with Shadcn
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Authentication**: Clerk
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Table Management**: TanStack Table
- **Image Processing**: html-to-image, html2canvas-pro

### Backend
- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Database ORM**: Prisma with PostgreSQL
- **Authentication**: Clerk
- **File Upload**: Multer
- **AI Integration**: Google Generative AI (Gemini)

## Local Development

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm
- PostgreSQL database

### Repository Setup
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd diet-planner-tool
   ```

2. Create environment files for both frontend and backend (see Environment Variables section below).

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or if using pnpm
   pnpm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or if using pnpm
   pnpm dev
   ```

4. The frontend application will be available at `http://localhost:5173`

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or if using pnpm
   pnpm install
   ```

3. Run Prisma migrations to set up the database:
   ```bash
   npx prisma migrate dev
   # or if using pnpm
   pnpm prisma migrate dev
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or if using pnpm
   pnpm dev
   ```

5. The backend API will be available at `http://localhost:8080`

## Environment Variables

### Frontend (.env)
Create a `.env` file in the frontend directory with the following variables:
```
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BACKEND_BASE_ROUTE=http://localhost:8080/api/v1
```

### Backend (.env)
Create a `.env` file in the backend directory with the following variables:
```
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/meal_planner?schema=public"

# Clerk Authentication
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Google Generative AI
GEMINI_API_KEY=your_gemini_api_key

# Optional
PORT=8080
CORS=http://localhost:5173
```

**Note**: Never commit your `.env` files to version control. Make sure they are included in `.gitignore`.

## Database (Prisma + PostgreSQL)

The application uses Prisma ORM with PostgreSQL. The database schema is defined in `backend/prisma/schema.prisma`.

### Key Database Models
- **Users**: Stores user information including role (CLIENT, TEAM, ADMIN)
- **Clients**: Tracks clients and their coach relationships
- **MealPlans**: Stores meal plans created for clients

### Prisma Commands
- Generate Prisma client:
  ```bash
  npx prisma generate
  ```

- Run migrations:
  ```bash
  npx prisma migrate dev
  ```

- Reset database (caution - this will delete all data):
  ```bash
  npx prisma migrate reset
  ```

- View database with Prisma Studio:
  ```bash
  npx prisma studio
  ```

## Deployment

The project is set up in a single repo with separate folder for frontend and backend. The deployment pipeline is  managed by [Netlify](https://netlify.com) (Frontend) and [Koyeb](https://koyeb.com) (Backend). Just follow the below steps.

### Frontend Deployment (Netlify)

1. Connect your GitHub repository to Netlify
2. Configure the build settings:
   - Base directory: `frontend`
   - Build command: `npm run build` or `pnpm build`
   - Publish directory: `frontend/dist`
3. Add environment variables in the Netlify dashboard (same as frontend `.env` file)
4. Configure the `netlify.toml` file (already included in the repo) for proper SPA routing

Netlify will automatically detect changes to the `frontend` directory and trigger new deployments.

### Backend Deployment (Koyeb)

1. Connect your GitHub repository to Koyeb
2. Configure the service:
   - Base directory: `backend`
   - Build command: `npm install` or `pnpm install`
   - Run command: `npm start` or `pnpm start`
3. Set up environment variables in the Koyeb dashboard (same as backend `.env` file)
4. Connect to your PostgreSQL database (Neon DB or any other provider)

Koyeb will automatically detect changes to the `backend` directory and trigger new deployments.

## Project Structure

```
/ (root directory)
├── frontend/                  # Frontend application
│   ├── dist/                  # Build output
│   ├── public/                # Static assets
│   ├── src/                   # Source code
│   │   ├── assets/            # Images, fonts, etc.
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # Utility functions and libraries
│   │   ├── pages/             # Page components
│   │   ├── store/             # Zustand state management
│   │   ├── templates/         # Page layout templates
│   │   ├── index.css          # Global CSS
│   │   ├── main.tsx           # Application entry point
│   │   └── types.ts           # TypeScript type definitions
│   ├── .env                   # Environment variables
│   ├── netlify.toml           # Netlify configuration
│   ├── package.json           # Frontend dependencies and scripts
│   ├── tsconfig.json          # TypeScript configuration
│   └── vite.config.ts         # Vite configuration
│
├── backend/                   # Backend application
│   ├── dist/                  # Build output
│   ├── prisma/                # Prisma ORM
│   │   ├── migrations/        # Database migrations
│   │   └── schema.prisma      # Database schema
│   ├── src/                   # Source code
│   │   ├── middleware/        # Express middleware
│   │   ├── routers/           # API routes
│   │   ├── service/           # Business logic
│   │   ├── types/             # TypeScript type definitions
│   │   ├── db.ts              # Database connection
│   │   └── index.ts           # Server entry point
│   ├── uploads/               # Uploaded files storage
│   ├── .env                   # Environment variables
│   └── package.json           # Backend dependencies and scripts
│
└── README.md                  # Project documentation
```

## Key Scripts & Commands

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reloading |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npx prisma migrate dev` | Run database migrations |
| `npx prisma generate` | Generate Prisma client |
| `npx prisma studio` | Open Prisma Studio |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
