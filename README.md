# Supabase-like Database Platform

A comprehensive web-based PostgreSQL database management platform with beautiful, modern UI.

## Features

- **Project Management**: Create and manage multiple PostgreSQL projects
- **Docker Integration**: Automatic PostgreSQL container provisioning
- **Database Management**:
  - Tables browser with row counts and metadata
  - SQL Editor with Monaco Editor (VS Code-like)
  - Query execution and results display
- **Authentication**: JWT-based auth system with login/register
- **API Management**:
  - Auto-generated API keys (anon and service role)
  - REST API documentation
- **Storage**: File and bucket management interface
- **Settings**: Project configuration and danger zone
- **Beautiful UI**: Dark theme with Supabase-inspired design using shadcn/ui

## Tech Stack

- **Frontend**: Next.js 14 (Pages Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI + Tailwind)
- **Database**: PostgreSQL (Docker containers)
- **Authentication**: JWT with bcryptjs
- **Code Editor**: Monaco Editor
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ 
- Docker Desktop (for database containers)
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
JWT_SECRET=your-secret-key-here
```

3. Make sure Docker Desktop is running

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

### First Time Setup

1. Register a new account on the login page
2. Create your first project - this will spin up a PostgreSQL container
3. Navigate to the SQL Editor to create tables and insert data
4. Browse your tables in the Tables section
5. Get your API keys from the API Keys page

### Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn/ui components
│   ├── layout/      # Layout components (Sidebar, Header)
│   └── common/      # Shared components (Loading, EmptyState, etc.)
├── lib/
│   ├── db/          # Database utilities (Docker, connection, schema)
│   ├── auth/        # Authentication (JWT, middleware)
│   └── storage/     # Project storage management
├── pages/
│   ├── api/         # API routes
│   ├── projects/    # Project pages
│   └── index.tsx    # Login page
└── styles/
    └── globals.css  # Global styles with design tokens
```

## Design System

The platform uses a Supabase-inspired design system with:

- **Colors**: Deep dark blue backgrounds with green accent (#3ECF8E)
- **Typography**: Inter for UI, JetBrains Mono for code
- **Animations**: Smooth transitions (150-300ms)
- **Components**: Professional shadcn/ui components
- **Spacing**: 4px base unit

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/[id]` - Get project details
- `DELETE /api/projects/[id]` - Delete project

### Database
- `GET /api/database/tables?projectId=[id]` - List tables
- `POST /api/database/sql` - Execute SQL query

## Docker Management

The platform automatically manages PostgreSQL containers:

- Each project gets its own PostgreSQL 15 container
- Containers use random ports (5433+)
- Data persists in Docker volumes
- Containers can be stopped/started/deleted

## Security

- JWT tokens stored in HTTP-only cookies
- Passwords hashed with bcrypt
- API keys encrypted at rest
- Parameterized SQL queries to prevent injection
- Row Level Security (RLS) support

## Development

### Adding New Pages

1. Create page in `src/pages/projects/[id]/`
2. Add route to sidebar in `src/components/layout/Sidebar.tsx`
3. Add API route if needed in `src/pages/api/`

### Customizing Design

Edit design tokens in:
- `src/styles/globals.css` (CSS variables)
- `tailwind.config.js` (Tailwind theme)

## Troubleshooting

**Docker errors**: Make sure Docker Desktop is running

**Port conflicts**: The platform uses ports 5433+ for databases

**Connection errors**: Check if the PostgreSQL container is running

## License

MIT

## Credits

Inspired by Supabase's beautiful design and developer experience.



