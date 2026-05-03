# Development Guide

This guide covers common development tasks and patterns used in the TanStack Starter template.

## Table of Contents

1. [Adding Pages](#adding-pages)
2. [Creating Components](#creating-components)
3. [Working with Forms](#working-with-forms)
4. [Managing Data](#managing-data)
5. [Authentication & Authorization](#authentication--authorization)
6. [Styling & Theming](#styling--theming)
7. [Best Practices](#best-practices)

## Adding Pages

### Creating a Protected User Page

```tsx
// app/_client/profile/page.tsx
'use client';

import React from 'react';
import { useAuth } from '@/lib/stores/auth';
import { MainLayout } from '@/components/layouts/MainLayout';

export default function ProfilePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{user?.name}</h1>
        <p className="text-muted-foreground">{user?.email}</p>
      </div>
    </MainLayout>
  );
}
```

### Creating an Admin-Only Page

```tsx
// app/_admin/settings/page.tsx
'use client';

import React from 'react';
import { useAuth } from '@/lib/stores/auth';
import { MainLayout } from '@/components/layouts/MainLayout';

export default function SettingsPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <MainLayout><div>Loading...</div></MainLayout>;

  if (user?.role !== 'admin') {
    return (
      <MainLayout>
        <div className="text-red-600">Access denied. Admin role required.</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold">Admin Settings</h1>
      {/* Page content */}
    </MainLayout>
  );
}
```

## Creating Components

### Creating a Custom Component

```tsx
// components/shared/StatsCard.tsx
'use client';

import React from 'react';
import { Card } from '@/components/ui/card';

interface StatsCardProps {
  title: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
}

export function StatsCard({
  title,
  value,
  description,
  icon,
}: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
    </Card>
  );
}
```

## Working with Forms

### Creating a Login Form

```tsx
// components/forms/LoginForm.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/stores/auth';
import { DynamicForm } from '@/components/forms/DynamicForm';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password too short'),
});

export function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    setError(null);
    try {
      await login(data.email, data.password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {error && <div className="text-red-600 mb-4">{error}</div>}
      <DynamicForm
        fields={[
          {
            name: 'email',
            label: 'Email',
            type: 'email',
            required: true,
          },
          {
            name: 'password',
            label: 'Password',
            type: 'password',
            required: true,
          },
        ]}
        schema={loginSchema}
        onSubmit={handleSubmit}
        submitLabel="Sign In"
        isLoading={isLoading}
      />
    </div>
  );
}
```

## Managing Data

### Fetching Data with useQuery

```tsx
'use client';

import React from 'react';
import { useFetch } from '@/lib/hooks';
import { User } from '@/lib/types';

export function UsersList() {
  const { data, isLoading, error } = useFetch<User[]>(
    ['users'],
    '/api/users'
  );

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading users</div>;

  return (
    <ul className="space-y-2">
      {data?.map((user) => (
        <li key={user.id} className="p-2 border rounded">
          {user.name} - {user.email}
        </li>
      ))}
    </ul>
  );
}
```

### Creating Data with useMutation

```tsx
'use client';

import React from 'react';
import { useMutate } from '@/lib/hooks';
import { apiClient } from '@/lib/api/client';

export function CreateUserForm() {
  const mutation = useMutate(
    async (formData) => apiClient.post('/api/users', formData),
    (data) => {
      console.log('User created:', data);
      // Optionally refetch users
    },
    (error) => {
      console.error('Failed to create user:', error);
    }
  );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        await mutation.mutateAsync(Object.fromEntries(formData));
      }}
      className="space-y-4"
    >
      <input
        name="name"
        placeholder="Name"
        className="w-full px-3 py-2 border rounded"
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        className="w-full px-3 py-2 border rounded"
      />
      <button
        type="submit"
        disabled={mutation.isPending}
        className="px-4 py-2 bg-primary text-white rounded disabled:opacity-50"
      >
        {mutation.isPending ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
```

## Authentication & Authorization

### Checking Authentication Status

```tsx
'use client';

import { useAuth } from '@/lib/stores/auth';

export function MyComponent() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return <div>Welcome, {user?.name}!</div>;
}
```

### Role-Based Access Control

```tsx
'use client';

import { useAuth } from '@/lib/stores/auth';

export function AdminPanel() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  if (user?.role !== 'admin') {
    return <div className="text-red-600">Access denied</div>;
  }

  return <div>Admin Panel</div>;
}
```

### Logging Out

```tsx
'use client';

import { useAuth } from '@/lib/stores/auth';
import { useRouter } from 'next/navigation';

export function LogoutButton() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-600 text-white rounded"
    >
      Logout
    </button>
  );
}
```

## Styling & Theming

### Using Design Tokens

```tsx
<div className="bg-background text-foreground">
  <p className="text-muted-foreground">Secondary text</p>
  <button className="bg-primary text-primary-foreground">Primary Button</button>
  <button className="bg-secondary text-secondary-foreground">
    Secondary Button
  </button>
</div>
```

### Dark Mode

The template includes automatic dark mode support. Users can toggle dark mode, and the `<html>` tag will have the `dark` class applied.

```tsx
// app/layout.tsx already includes dark mode support via Tailwind
<html lang="en" className="bg-background">
```

### Creating Variants

```tsx
// Use className with conditions
<div className={cn(
  'p-4 rounded-lg border',
  variant === 'primary' && 'bg-primary text-primary-foreground',
  variant === 'secondary' && 'bg-secondary text-secondary-foreground',
)}>
  Content
</div>
```

## Best Practices

### 1. Always Use TypeScript

```tsx
// ✅ Good
interface UserProps {
  id: string;
  name: string;
}

function UserCard({ id, name }: UserProps) {
  return <div>{name}</div>;
}

// ❌ Avoid
function UserCard(props: any) {
  return <div>{props.name}</div>;
}
```

### 2. Use Server Components When Possible

```tsx
// ✅ Good - This is a Server Component by default
export default function Page() {
  // Can access databases, APIs, etc.
  return <div>Server Component</div>;
}

// Use 'use client' only when you need interactivity
'use client';

export function InteractiveComponent() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### 3. Handle Loading and Error States

```tsx
export function DataComponent() {
  const { data, isLoading, error } = useFetch(['key'], '/api/data');

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return <EmptyState />;

  return <DataView data={data} />;
}
```

### 4. Use Semantic HTML

```tsx
// ✅ Good
<main>
  <header>
    <nav>Navigation</nav>
  </header>
  <article>Content</article>
  <aside>Sidebar</aside>
  <footer>Footer</footer>
</main>

// ❌ Avoid
<div className="main">
  <div className="header">
    <div className="nav">Navigation</div>
  </div>
</div>
```

### 5. Consistent Error Handling

```tsx
// API client handles auth errors
// Components should handle user-facing errors
try {
  const data = await apiClient.post('/api/users', userData);
} catch (error: any) {
  setErrorMessage(error.message);
}
```

### 6. Use Constants for URLs and API Endpoints

```tsx
// lib/constants/api.ts
export const API_ENDPOINTS = {
  USERS: '/api/users',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
} as const;
```

## File Naming Conventions

- **Components**: PascalCase (e.g., `UserCard.tsx`)
- **Pages**: lowercase (e.g., `page.tsx`)
- **API routes**: lowercase (e.g., `route.ts`)
- **Utilities/Hooks**: camelCase (e.g., `useAuth.ts`)
- **Types**: PascalCase (e.g., `User.ts`)

## Commit Message Format

```
feat: Add new feature
fix: Fix a bug
docs: Update documentation
style: Code style changes
refactor: Code refactoring
perf: Performance improvements
test: Add or update tests
chore: Maintenance tasks
```

## Testing

Add tests using Vitest:

```bash
pnpm add -D vitest @testing-library/react jsdom
```

```tsx
// lib/api/client.test.ts
import { describe, it, expect } from 'vitest';
import { apiClient } from './client';

describe('apiClient', () => {
  it('should make GET requests', async () => {
    // Test implementation
  });
});
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
pnpm dev -- -p 3001
```

### Build Issues

```bash
# Clear cache and reinstall
rm -rf .next node_modules
pnpm install
pnpm dev
```

### TypeScript Errors

```bash
# Regenerate TypeScript declarations
pnpm tsc --noEmit
```

---

For more information, refer to the main [README.md](./README.md) or the official documentation links.
