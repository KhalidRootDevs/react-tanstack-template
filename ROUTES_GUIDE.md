# Routes Guide

## Route Structure

The application is organized with clear route groups for different access levels:

### Public Routes (No Authentication Required)

```
/                              Home page with overview and CTAs
/demo                          Component demos hub
/demo/datatable                Interactive DataTable demo
/demo/forms                    Interactive Forms demo
/auth/login                    Login page
/auth/register                 Registration page
```

### Protected Routes (Authentication Required)

```
/dashboard                     User dashboard
/admin/users                   Admin user management (DataTable)
/admin/analytics               Admin analytics page
```

## Route Groups & Organization

The app uses Next.js route groups (folders with underscores) for better organization:

### Structure

```
app/
├── page.tsx                  # Home page (public)
├── layout.tsx                # Root layout with providers
├── providers.tsx             # Client-side providers
├── demo/                     # PUBLIC demo section
│   ├── page.tsx             # Demo hub
│   ├── datatable/
│   │   └── page.tsx         # DataTable demo
│   └── forms/
│       └── page.tsx         # Forms demo
├── _auth/                    # AUTH ROUTES (hidden from URL)
│   ├── login/
│   │   └── page.tsx         # /auth/login
│   └── register/
│       └── page.tsx         # /auth/register
├── _client/                  # CLIENT ROUTES (protected)
│   └── dashboard/
│       └── page.tsx         # /dashboard (protected)
└── _admin/                   # ADMIN ROUTES (protected)
    ├── users/
    │   └── page.tsx         # /admin/users (admin only)
    └── analytics/
        └── page.tsx         # /admin/analytics (admin only)
```

### What are Route Groups?

Folders prefixed with `_` (like `_auth`, `_client`, `_admin`) are **route groups**:
- They don't appear in the URL
- They help organize routes logically
- They can share layouts
- `/app/_auth/login/page.tsx` → URL: `/auth/login`
- `/app/_client/dashboard/page.tsx` → URL: `/dashboard`

## Demo Routes (Public & Interactive)

The `/demo` section is fully public and showcases:

### DataTable Demo
- **URL**: `/demo/datatable`
- **Features**: Search, sort, filter, pagination
- **Data**: 12 sample users
- **Code Examples**: Copy-paste ready
- **No Auth Required**: ✓

### Forms Demo
- **URL**: `/demo/forms`
- **Features**: 9 input types, validation, dynamic fields
- **Example**: Complete user form with addresses
- **Code Examples**: Copy-paste ready
- **No Auth Required**: ✓

## Navigation Flow

### First-Time Visitor Flow

```
/ (Home)
├── /demo (View Demos)
│   ├── /demo/datatable (Interactive demo)
│   └── /demo/forms (Interactive demo)
└── /auth/register (Create account)
```

### Returning User Flow

```
/ (Home)
└── /auth/login (Sign in)
    └── /dashboard (Dashboard)
        ├── View profile
        └── Or /admin/users (if admin)
```

## Access Control

### Public Routes
No authentication check. Everyone can access:
- `/` - Home
- `/demo` - Demos hub
- `/demo/datatable` - DataTable demo
- `/demo/forms` - Forms demo
- `/auth/login` - Login page
- `/auth/register` - Registration page

### Protected Routes
Require authentication. Will redirect to `/auth/login` if not authenticated:
- `/dashboard` - User dashboard
- `/admin/users` - Admin users table
- `/admin/analytics` - Admin analytics

### Admin-Only Routes
Require authentication AND admin role. Will show access denied if not admin:
- `/admin/users` - Admin users table
- `/admin/analytics` - Admin analytics

## Implementation

### Checking Authentication

```tsx
'use client';

import { useAuth } from '@/lib/stores/auth';
import { useRouter } from 'next/navigation';

export default function ProtectedPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, isLoading, router]);

  if (isLoading) return <div>Loading...</div>;
  if (!user) return null;

  return <div>Protected content</div>;
}
```

### Checking Admin Role

```tsx
if (user?.role !== 'admin') {
  return <div>Access denied. Admin required.</div>;
}
```

## URL Patterns

### With Query Parameters

DataTable supports URL-based filtering:

```
/demo/datatable                                    # Default
/demo/datatable?search=john                        # Filter
/demo/datatable?page=2                             # Pagination
/demo/datatable?pageSize=25                        # Items per page
/demo/datatable?sortBy=name&sortOrder=asc          # Sorting
/demo/datatable?search=john&page=2&sortBy=email    # Combined
```

All parameters are maintained and shareable via URL.

## Test Credentials

For demo purposes, the app includes test accounts:

```
Admin Account:
  Email: admin@example.com
  Password: password

User Account:
  Email: user@example.com
  Password: password
```

These can be used to:
1. Login to `/auth/login`
2. Access `/dashboard`
3. Admin users access `/admin/users` and `/admin/analytics`

## Creating New Routes

### Public Route

```
app/
└── new-page/
    └── page.tsx
```

URL will be `/new-page`

### Protected Route (with route group)

```
app/
└── _private/           # Route group (underscore prefix)
    └── secret/
        └── page.tsx
```

URL will be `/secret` (route group hidden from URL)

Add auth check in the component.

### Route Group with Shared Layout

```
app/
└── _private/
    ├── layout.tsx      # Shared layout for all routes
    ├── page1/
    │   └── page.tsx
    └── page2/
        └── page.tsx
```

## Best Practices

### Do's
- ✓ Use route groups to organize related pages
- ✓ Check authentication in pages that need it
- ✓ Redirect unauthenticated users to `/auth/login`
- ✓ Use `useRouter().push()` for programmatic navigation
- ✓ Use `<Link>` for static navigation
- ✓ Keep public demo routes accessible

### Don'ts
- ✗ Don't put secrets in route filenames
- ✗ Don't require auth for demo routes
- ✗ Don't hardcode redirect URLs
- ✗ Don't forget to handle loading states

## Quick Reference

| Route | Type | Auth | View |
|-------|------|------|------|
| `/` | Public | No | Home page |
| `/demo` | Public | No | Demos hub |
| `/demo/datatable` | Public | No | DataTable demo |
| `/demo/forms` | Public | No | Forms demo |
| `/auth/login` | Public | No | Login page |
| `/auth/register` | Public | No | Register page |
| `/dashboard` | Protected | Yes | User dashboard |
| `/admin/users` | Protected | Yes (Admin) | Users table |
| `/admin/analytics` | Protected | Yes (Admin) | Analytics |

## Upcoming Features

- [ ] Profile page under `/dashboard/profile`
- [ ] Settings page under `/dashboard/settings`
- [ ] More admin pages under `/admin/`
- [ ] API documentation at `/api/docs`
- [ ] Component library showcase at `/components`

## Related Documentation

- **Authentication**: `lib/stores/auth.tsx`
- **Layout Components**: `components/layouts/`
- **Forms**: `FORMS_GUIDE.md`
- **DataTable**: `DATATABLE_GUIDE.md`

