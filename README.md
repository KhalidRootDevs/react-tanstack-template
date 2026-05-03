# TanStack React Starter Template

A modern, production-ready React starter template built with the TanStack ecosystem. Features authentication, data management, and a comprehensive UI component library.

## ✨ Features

- **TanStack Ecosystem**: Router, Query, Form, and Table integration
- **Authentication**: Context-based auth system with role-based access control
- **API Integration**: Axios client with request/response interceptors
- **Form Management**: Zod validation with TanStack Form
- **Data Tables**: Advanced table component with sorting, filtering, and pagination
- **Dashboard**: Admin and user dashboards with Recharts visualizations
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Mobile-first approach with Tailwind CSS v4
- **Dark Mode**: Built-in dark mode support

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/KhalidRootDevs/react-tanstack-template.git
cd tanstack-starter

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

Visit `http://localhost:3000` in your browser.

## 📁 Project Structure

```
├── app/
│   ├── _auth/              # Authentication pages (login, register)
│   ├── _client/            # User dashboard and pages
│   ├── _admin/             # Admin-only pages (users, analytics)
│   ├── api/                # API routes
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Home page
│
├── components/
│   ├── forms/              # Form components
│   │   └── DynamicForm.tsx # Reusable form with validation
│   ├── tables/             # Table components
│   │   └── DataTable.tsx   # Advanced table component
│   ├── layouts/            # Layout components
│   │   ├── MainLayout.tsx  # Dashboard layout with sidebar
│   │   └── AuthLayout.tsx  # Auth pages layout
│   └── ui/                 # shadcn/ui components
│
├── lib/
│   ├── api/
│   │   └── client.ts       # Axios API client with interceptors
│   ├── types/
│   │   └── index.ts        # TypeScript type definitions
│   ├── stores/
│   │   └── auth.tsx        # Auth context and provider
│   └── hooks/
│       └── index.ts        # Custom hooks (useFetch, useMutate)
│
└── public/                 # Static assets
```

## 🔐 Authentication

The template includes a complete authentication system with:

- **Login Page**: `/login`
- **Register Page**: `/register`
- **Dashboard**: `/dashboard` (protected route)
- **Admin Pages**: `/admin/*` (role-based access)

### Mock Authentication

For development, the app uses mock authentication. To test:
- **Admin user**: Use any email containing "admin" (e.g., `admin@example.com`)
- **Regular user**: Use any other email

Replace the mock API routes in `app/api/auth/*` with your real authentication service.

## 🎯 Key Components

### DynamicForm
Reusable form component with built-in Zod validation:

```tsx
<DynamicForm
  fields={[
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true },
  ]}
  schema={validationSchema}
  onSubmit={handleSubmit}
  submitLabel="Sign In"
/>
```

### DataTable
Advanced table component with sorting, filtering, and pagination:

```tsx
<DataTable
  columns={columns}
  data={data}
  enableSearch={true}
  pageSize={10}
/>
```

### MainLayout
Sidebar layout for authenticated pages:

```tsx
<MainLayout showSidebar={true}>
  <YourPageContent />
</MainLayout>
```

## 🛠️ Customization

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### Theme Colors

Edit `app/globals.css` to customize design tokens:

```css
:root {
  --primary: oklch(0.205 0 0);
  --background: oklch(1 0 0);
  /* ... more tokens */
}
```

## 📦 Dependencies

### Core
- **Next.js 15**: React framework
- **React 19**: UI library
- **TypeScript**: Type safety

### TanStack
- **@tanstack/react-router**: Advanced routing
- **@tanstack/react-query**: Server state management
- **@tanstack/react-form**: Form management
- **@tanstack/react-table**: Table component

### UI & Styling
- **Tailwind CSS v4**: Utility-first CSS
- **shadcn/ui**: High-quality component library
- **Recharts**: Data visualization

### Utilities
- **Axios**: HTTP client
- **Zod**: Schema validation
- **Lucide React**: Icon library

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel CLI
vercel deploy
```

### Docker

```bash
docker build -t tanstack-starter .
docker run -p 3000:3000 tanstack-starter
```

## 📝 API Routes

The template includes mock API routes. Replace with your backend:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

## 🔄 Data Fetching

Use the custom `useFetch` hook for data management:

```tsx
const { data, isLoading, error } = useFetch(
  ['users'],
  '/api/users'
);
```

Or use mutations:

```tsx
const mutation = useMutate(
  async (formData) => apiClient.post('/api/users', formData),
  (data) => console.log('Success!'),
  (error) => console.log('Error:', error)
);
```

## 🧪 Testing

Add tests using your preferred testing framework:

```bash
pnpm add -D vitest @testing-library/react
```

## 📚 Documentation

- [TanStack Documentation](https://tanstack.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the [GitHub Issues](https://github.com/yourusername/tanstack-starter/issues)
2. Read the documentation links above
3. Ask in the TanStack Discord community

## 🎓 Learning Resources

- [TanStack Router Tutorial](https://tanstack.com/router/latest)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [TanStack Form Examples](https://tanstack.com/form/latest/docs/guide/basic-concepts)
- [TanStack Table Guide](https://tanstack.com/table/v8/docs/guide/introduction)

---

Built with ❤️ using TanStack and modern web technologies.
