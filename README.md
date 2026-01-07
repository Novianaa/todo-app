# Todo App

A modern, full-stack todo application built with React, TypeScript, NestJS, and TailwindCSS.

## Features

- ✅ Create, read, and toggle todos
- 🔍 Real-time search filtering
- 🚀 NestJS backend with in-memory storage

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Query** - Server state management
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **shadcn/ui** - Pre-built UI components

### Backend
- **NestJS** - Node.js framework for building efficient, scalable server-side applications
- **TypeScript** - Type safety
- **class-validator & class-transformer** - Validation and transformation

### Runtime
- **Node.js** >= 18.x (Recommended: 20.x or 22.x)

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 10.x or higher

### Installation

1. Install dependencies for both frontend and backend:
```bash
# Install backend dependencies
cd todo-nest
npm install

# Install frontend dependencies
cd ../todo-ui
npm install
```

2. Start the backend server:
```bash
cd todo-nest
npm run start:dev
```

3. In a new terminal, start the frontend development server:
```bash
cd todo-ui
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal). The backend runs on `http://localhost:3000` by default.

### Building for Production

1. Build the backend:
```bash
cd todo-nest
npm run build
```

2. Build the frontend:
```bash
cd ../todo-ui
npm run build
```

3. Start the backend in production mode:
```bash
cd ../todo-nest
npm run start:prod
```

The frontend build will be in `todo-ui/dist` and can be served by any static file server.

### Development Commands

#### Backend (todo-nest)
- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Run production server
- `npm run test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

#### Frontend (todo-ui)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## API Endpoints

### GET /api/todos
Retrieve all todos with optional search filtering.

**Query Parameters:**
- `search` (optional) - Filter todos by title

**Response:**
```json
[
    {
        "id": 1,
        "title": "belajar",
        "completed": false
    },
    {
        "id": 2,
        "title": "gdgdfg",
        "completed": false
    }
]
```

### POST /api/todos
Create a new todo.

**Request Body:**
```json
{
  "title": "New todo title"
}
```

**Response:**
```json
{
    "id": 1,
    "title": "belajar",
    "completed": false
}
```

### PATCH /api/todos/:id
Toggle the completed status of a todo.

**Response:**
```json
{
  "id": "1",
  "title": "belajar",
  "completed": true
}
```

## Technical Decisions

### 1. **In-Memory Storage with NestJS**
The backend uses NestJS with in-memory storage for simplicity and rapid development. This is ideal for prototyping and small applications. For production use with persistence, consider integrating a database like PostgreSQL or MongoDB.

**Decision Rationale:**
- No external database dependencies needed for MVP
- Fast development and testing
- Easy to understand and modify
- Can be replaced with a proper database later

### 2. **React Query for Server State Management**
We use React Query (TanStack Query) for managing server state instead of manual fetch calls. This provides:
- Automatic caching and revalidation
- Built-in loading and error states
- Optimistic updates capability
- Reduced boilerplate code

**Decision Rationale:**
- Reduces complexity in state management
- Provides excellent developer experience
- Handles stale data automatically
- Makes testing easier with mock query clients

### 3. **Client-Side Search with Server-Side Capability**
The search input on the frontend sends requests to the backend with the search query, allowing the backend to filter todos. This approach is scalable for large datasets.

**Decision Rationale:**
- Backend filtering is more efficient for large datasets
- Easy to implement pagination in the future
- Reduces frontend data processing
- Complies with the requirement for simple title filtering


## Future Improvements

- Add persistent database storage
- Implement user authentication
- Add due dates and priorities
- Add categories or tags
- Implement todo deletion
- Add data export functionality
- Integrate with external services via webhooks
