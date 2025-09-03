# Next.js Post Management App

A web application for browsing and managing posts with authentication, commenting, search and pagination features.

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **TypeScript**
- **Tailwind CSS** + tailwindcss-animate
- **React Query** (@tanstack/react-query)
- **Radix UI** components (@radix-ui/react-select, react-avatar, react-slot)
- **Lucide React** icons
- **Sonner** for toast notifications
- **Jest** + React Testing Library

## Getting Started

1. **Clone and install**

   ```bash
   git clone <repository-url>
   cd next-dummyjson-app-tests
   pnpm install
   ```

2. **Run development server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
pnpm dev          # Development server
pnpm build        # Production build
pnpm start        # Production server
pnpm test         # Run tests
pnpm test:watch   # Tests in watch mode
pnpm lint         # ESLint check
```

## Demo Account

- **Username:** `emilys`
- **Password:** `emilyspass`

## Project Structure

```
next-dummyjson-app-tests/
├── app/                     # Next.js App Router
│   ├── (auth)/login/        # Login page
│   ├── api/                 # API routes (login, logout, me, comments)
│   ├── posts/[id]/          # Post detail page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── ui/                  # Base UI components
│   ├── CommentForm.tsx      # Comment form
│   ├── CommentList.tsx      # Comments display
│   ├── FilterBar.tsx        # Sort/filter controls
│   ├── Pager.tsx            # Pagination
│   ├── PostCard.tsx         # Post card component
│   ├── SearchBar.tsx        # Search input
│   └── TopNav.tsx           # Navigation header
├── lib/                     # Utilities
│   ├── dummyClient.ts       # React Query hooks
│   ├── posts.ts             # Post utilities
│   └── utils.ts             # Helper functions
├── __tests__/               # Test files
├── middleware.ts            # Route protection
└── test-utils.tsx           # Testing utilities
```

## API Integration

Uses [DummyJSON API](https://dummyjson.com/) for:

- User authentication
- Posts data with pagination
- Comments system

## Testing

```bash
pnpm test
```
