# Integration Guide

This guide explains how to integrate real backend services with the TanStack Starter template.

## Table of Contents

1. [Database Integration](#database-integration)
2. [Authentication Services](#authentication-services)
3. [File Storage](#file-storage)
4. [Analytics](#analytics)
5. [API Gateway](#api-gateway)

## Database Integration

### Supabase (Recommended)

#### Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Get your API credentials from the project settings
3. Add environment variables:

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
```

#### Usage Example

```tsx
// lib/api/supabase.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

```tsx
// Fetch users from Supabase
const { data, error } = await supabase
  .from('users')
  .select('*')
  .eq('role', 'admin');
```

### Neon PostgreSQL

#### Setup

1. Create a Neon project at [neon.tech](https://neon.tech)
2. Get your connection string
3. Add environment variables:

```env
# .env.local
DATABASE_URL=your_connection_string
```

#### Usage with Drizzle ORM

```bash
pnpm add drizzle-orm @neondatabase/serverless
```

```tsx
// lib/db/schema.ts
import { pgTable, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).unique(),
  password: varchar('password', { length: 255 }),
  name: varchar('name', { length: 255 }),
  role: varchar('role', { length: 50 }).default('user'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
```

### MongoDB

#### Setup

1. Create a MongoDB cluster at [mongodb.com](https://mongodb.com)
2. Get your connection string
3. Add environment variables:

```env
# .env.local
MONGODB_URI=your_connection_string
```

#### Usage with Mongoose

```bash
pnpm add mongoose
```

```tsx
// lib/db/models/User.ts
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String },
  role: { type: String, default: 'user' },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.models.User || mongoose.model('User', userSchema);
```

## Authentication Services

### Supabase Auth (Recommended)

Already integrated with Supabase database setup.

```tsx
// lib/services/auth.ts
import { supabase } from '@/lib/api/supabase';

export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });

  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
}
```

### NextAuth.js

#### Setup

```bash
pnpm add next-auth
```

```env
# .env.local
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
```

#### Configuration

```tsx
// app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcrypt';
import { getUserByEmail } from '@/lib/db/queries';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = await getUserByEmail(credentials.email);
        if (!user) return null;

        const passwordsMatch = await compare(
          credentials.password as string,
          user.password
        );

        if (!passwordsMatch) return null;

        return user;
      },
    }),
  ],
});

export const { GET, POST } = handlers;
```

### Auth0

#### Setup

1. Create an Auth0 application
2. Add environment variables:

```env
# .env.local
AUTH0_SECRET=your_secret
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://your-domain.auth0.com
AUTH0_CLIENT_ID=your_client_id
AUTH0_CLIENT_SECRET=your_client_secret
```

```bash
pnpm add @auth0/nextjs-auth0
```

## File Storage

### Vercel Blob Storage

```bash
pnpm add @vercel/blob
```

```tsx
// lib/services/storage.ts
import { put, del } from '@vercel/blob';

export async function uploadFile(file: File) {
  const blob = await put(file.name, file, { access: 'public' });
  return blob.url;
}

export async function deleteFile(url: string) {
  await del(url);
}
```

### AWS S3

```bash
pnpm add @aws-sdk/client-s3
```

```tsx
// lib/services/s3.ts
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({ region: process.env.AWS_REGION });

export async function uploadFile(file: File, key: string) {
  const command = new PutObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: key,
    Body: await file.arrayBuffer(),
    ContentType: file.type,
  });

  await s3Client.send(command);
  return `https://${process.env.AWS_BUCKET_NAME}.s3.amazonaws.com/${key}`;
}

export async function deleteFile(key: string) {
  const command = new DeleteObjectCommand({
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: key,
  });

  await s3Client.send(command);
}
```

### Cloudinary

```bash
pnpm add next-cloudinary
```

```tsx
// components/ImageUpload.tsx
'use client';

import { CldUploadWidget } from 'next-cloudinary';

export function ImageUpload({ onUpload }: { onUpload: (url: string) => void }) {
  return (
    <CldUploadWidget
      uploadPreset="your_preset"
      onSuccess={(result: any) => onUpload(result.info.secure_url)}
    >
      {({ open }) => (
        <button onClick={() => open()}>Upload Image</button>
      )}
    </CldUploadWidget>
  );
}
```

## Analytics

### Vercel Analytics

Already configured in `app/layout.tsx`:

```tsx
import { Analytics } from '@vercel/analytics/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  );
}
```

### Google Analytics

```bash
pnpm add @react-ga/core @react-ga/router
```

```tsx
// app/layout.tsx
import ga from '@react-ga/core';

if (process.env.NODE_ENV === 'production') {
  ga.initialize(process.env.NEXT_PUBLIC_GA_ID!);
}
```

### Sentry Error Tracking

```bash
pnpm add @sentry/nextjs
```

```tsx
// next.config.mjs
import { withSentryConfig } from '@sentry/nextjs';

export default withSentryConfig(
  {
    // your next config
  },
  {
    org: 'your-org',
    project: 'your-project',
    authToken: process.env.SENTRY_AUTH_TOKEN,
  }
);
```

## API Gateway

### Vercel API Gateway

The template is already configured to work with Vercel's API Gateway.

```tsx
// lib/api/client.ts
const client = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
});
```

### Custom API Server

Update environment variables to point to your server:

```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
```

### GraphQL Integration

```bash
pnpm add graphql @apollo/client
```

```tsx
// lib/api/apollo.ts
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export const apolloClient = new ApolloClient({
  ssrMode: typeof window === 'undefined',
  link: new HttpLink({
    uri: process.env.NEXT_PUBLIC_GRAPHQL_URL,
    credentials: 'same-origin',
  }),
  cache: new InMemoryCache(),
});
```

## Environment Variables Checklist

Create `.env.local` with the services you're using:

```env
# API
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Database (choose one)
DATABASE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Authentication (choose one)
NEXTAUTH_SECRET=
NEXTAUTH_URL=
AUTH0_SECRET=

# File Storage
AWS_BUCKET_NAME=
AWS_REGION=

# Analytics
NEXT_PUBLIC_GA_ID=
SENTRY_AUTH_TOKEN=

# AI/LLM Services
OPENAI_API_KEY=
```

## Migration Steps

### From Mock Auth to Real Auth

1. **Update API routes** in `app/api/auth/` to use your auth service
2. **Update `lib/stores/auth.tsx`** to call your new endpoints
3. **Remove localStorage tokens** if using session-based auth
4. **Test thoroughly** before deploying

### From Mock Database to Real Database

1. **Define database schema** using your chosen ORM
2. **Update API routes** to query the database
3. **Update hooks** to fetch from new endpoints
4. **Run database migrations**
5. **Test all CRUD operations**

## Common Integration Patterns

### Protected API Routes

```tsx
// app/api/users/route.ts
import { auth } from '@/lib/auth'; // Your auth service

export async function GET(request: Request) {
  const session = await auth();

  if (!session) {
    return new Response('Unauthorized', { status: 401 });
  }

  if (session.user.role !== 'admin') {
    return new Response('Forbidden', { status: 403 });
  }

  // Your logic here
}
```

### Database Query with Error Handling

```tsx
async function getUsers() {
  try {
    const users = await db.query.users.findMany();
    return users;
  } catch (error) {
    console.error('[v0] Database error:', error);
    throw new Error('Failed to fetch users');
  }
}
```

### Caching with TanStack Query

```tsx
const { data } = useFetch(
  ['users'],
  '/api/users',
  true,
  1000 * 60 * 5 // 5 minute cache
);
```

---

For more detailed setup instructions, refer to the official documentation of each service. Need help? Check the [DEVELOPMENT.md](./DEVELOPMENT.md) guide.
