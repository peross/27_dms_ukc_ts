# Architecture Documentation

This document describes the architecture patterns used in this project.

## Backend Architecture: Service-Controller-Route-Middleware

The backend follows a layered architecture pattern:

```
Request → Route → Controller → Service → Database (Prisma)
                ↓
            Middleware
```

### Directory Structure

```
backend/src/
├── services/        # Business logic layer
│   ├── index.ts     # Service classes
│   └── types.ts     # Service types
├── controllers/     # Request/response handling
│   └── index.ts     # Controller classes
├── routes/          # Route definitions
│   └── index.ts     # Route handlers
├── middleware/      # Express middleware
│   ├── errorHandler.ts
│   ├── notFound.ts
│   └── index.ts
├── lib/             # Shared utilities
│   └── prisma.ts    # Prisma client
└── server.ts        # Express app setup
```

### Layer Responsibilities

#### Routes (`routes/`)
- Define HTTP endpoints
- Map URLs to controller methods
- Apply route-specific middleware
- Example: `router.get('/users', userController.getAll.bind(userController))`

#### Controllers (`controllers/`)
- Handle HTTP requests and responses
- Validate request data
- Call service methods
- Format responses
- Handle errors from services
- Example: `async getAll(req: Request, res: Response) { const users = await userService.getAll(); res.json(users); }`

#### Services (`services/`)
- Contain business logic
- Interact with database via Prisma
- Perform data transformations
- Handle business rules
- Example: `async getAll() { return await prisma.user.findMany(); }`

#### Middleware (`middleware/`)
- Cross-cutting concerns
- Error handling
- Authentication/authorization
- Request logging
- Validation
- Example: `errorHandler`, `notFound`, `authMiddleware`

### Example Flow

1. **Request arrives**: `GET /api/users`
2. **Route matches**: Route handler calls `userController.getAll()`
3. **Controller processes**: Controller calls `userService.getAll()`
4. **Service executes**: Service queries database via Prisma
5. **Response returns**: Data flows back through layers to client

## Frontend Architecture: Features-Based

The frontend uses a feature-based architecture where each feature is self-contained.

### Directory Structure

```
frontend/src/
├── features/        # Feature modules
│   └── example/     # Example feature
│       ├── api.ts           # API calls
│       ├── types.ts         # Feature types
│       ├── hooks/           # Feature hooks
│       │   └── useExample.ts
│       ├── components/      # Feature components
│       │   └── ExampleComponent.tsx
│       └── index.ts        # Feature exports
├── shared/          # Shared code
│   ├── components/  # Reusable components
│   ├── hooks/       # Shared hooks (useApi)
│   └── types/       # Shared types
├── lib/             # Utilities
│   ├── axios.ts     # Axios instance
│   └── utils.ts     # Helper functions
└── App.tsx          # Root component
```

### Feature Structure

Each feature should be self-contained with:

- **`api.ts`**: All API calls for this feature
- **`types.ts`**: TypeScript types/interfaces
- **`hooks/`**: Custom React hooks (using TanStack Query)
- **`components/`**: React components specific to this feature
- **`index.ts`**: Barrel export for clean imports

### Shared Code

The `shared/` folder contains:
- **Components**: Reusable UI components (Button, Card, etc.)
- **Hooks**: Generic hooks like `useApiQuery` and `useApiMutation`
- **Types**: Common types used across features

### Example Feature

```typescript
// features/users/types.ts
export interface User {
  id: string
  name: string
  email: string
}

// features/users/api.ts
import apiClient from '@/lib/axios'
export const userApi = {
  getAll: () => apiClient.get<User[]>('/api/users'),
  getById: (id: string) => apiClient.get<User>(`/api/users/${id}`),
}

// features/users/hooks/useUsers.ts
import { useApiQuery } from '@/shared/hooks/useApi'
export const useUsers = () => useApiQuery(['users'], '/api/users')

// features/users/components/UserList.tsx
export const UserList = () => {
  const { data, isLoading } = useUsers()
  // ... render users
}
```

### Benefits

1. **Scalability**: Easy to add new features
2. **Maintainability**: Each feature is isolated
3. **Reusability**: Shared code in `shared/` folder
4. **Testability**: Features can be tested independently
5. **Team Collaboration**: Teams can work on different features

## Adding New Features

### Backend

1. Create service in `services/`
2. Create controller in `controllers/`
3. Create routes in `routes/`
4. Add middleware if needed

### Frontend

1. Create feature folder in `features/`
2. Add `api.ts`, `types.ts`, `hooks/`, `components/`
3. Export from feature `index.ts`
4. Use in `App.tsx` or other components

