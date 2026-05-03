# Quick Start Guide - TanStack Starter Template

## 🚀 Start Here (2 minutes)

```bash
# 1. Start the development server
cd /vercel/share/v0-project
pnpm dev

# 2. Open browser
# Visit: http://localhost:3000
```

## 🧪 Test the App (3 minutes)

### Scenario 1: Sign Up as Regular User
```
1. Click "Get Started" on homepage
2. Fill registration form:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Confirm: password123
3. Click "Create Account"
4. You're now on the dashboard!
5. Notice the sidebar menu
```

### Scenario 2: Sign Up as Admin User
```
1. Go back to homepage (click logo or nav)
2. Click "Get Started" again
3. Fill registration form with email containing "admin":
   - Name: Jane Admin
   - Email: admin@company.com
   - Password: password123
4. Click "Create Account"
5. Now you see Admin menu items:
   - Users
   - Analytics
```

### Scenario 3: Try Admin Pages
```
1. Click "Users" in the sidebar
2. You'll see a table with sample users
3. Try the search box
4. Click column headers to sort
5. Click "Analytics"
6. See charts and metrics
```

### Scenario 4: Logout and Login
```
1. Click "Logout" in sidebar
2. You're back on login page
3. Use admin@company.com / password123
4. You're logged back in!
```

## 📁 Quick File Reference

### Need to Add...

#### A New User Page
```
Copy: /app/_client/dashboard/page.tsx
Create: /app/_client/mypage/page.tsx
Change: The page title and content
Wrap in: <MainLayout>
```

#### A New Admin Page
```
Copy: /app/_admin/users/page.tsx
Create: /app/_admin/newpage/page.tsx
Add: Role check - if (user?.role !== 'admin')
```

#### A New Form
```
Use: <DynamicForm> component
Define: Zod schema for validation
Copy: /app/_auth/login/page.tsx as example
```

#### A New Data Table
```
Use: <DataTable> component
Define: Column definitions
Copy: /app/_admin/users/page.tsx as example
```

#### A New API Route
```
Create: /app/api/resource/route.ts
Export: GET, POST, PUT, DELETE functions
Return: NextResponse.json(data)
```

## 🎨 Where to Change Things

| What | Where |
|------|-------|
| Colors/Theme | `app/globals.css` (CSS variables) |
| Site title | `app/layout.tsx` (metadata) |
| Logo text | `components/layouts/MainLayout.tsx` |
| Mock data | `app/_admin/users/page.tsx` |
| Homepage text | `app/page.tsx` |
| Dashboard stats | `app/_client/dashboard/page.tsx` |

## 🔑 Environment Variables

Current setup works without env vars. To use real backend:

```env
# Create .env.local file
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

For database integration, see [INTEGRATION.md](./INTEGRATION.md)

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `lsof -ti:3000 \| xargs kill -9` then `pnpm dev` |
| Module not found | `pnpm install` |
| TypeScript errors | `pnpm tsc --noEmit` |
| CSS not working | Check class names match design tokens in `globals.css` |
| API errors | Check browser console (F12) and terminal |

## 📚 Documentation Map

```
Start          → SETUP.md          (5 min read)
                    ↓
Full Overview  → README.md         (10 min read)
                    ↓
Code Examples  → DEVELOPMENT.md    (reference)
                    ↓
Real Services  → INTEGRATION.md    (when ready)
                    ↓
All Docs       → DOCS.md           (navigation)
```

## 🎯 Next Steps by Role

### I'm a Designer
1. Edit colors in `app/globals.css`
2. Check component variations in `/components/ui/`
3. Customize layouts in `/components/layouts/`

### I'm a Developer
1. Read `DEVELOPMENT.md` for code patterns
2. Add pages in `app/`
3. Create components in `components/`
4. Create API routes in `app/api/`

### I'm a DevOps Engineer
1. Follow `INTEGRATION.md` to set up database
2. Update `.env.local` with service credentials
3. Deploy to Vercel following `README.md`

### I'm a Product Manager
1. Check `SETUP.md` for feature overview
2. Test different user roles (admin vs user)
3. Review `/app/_admin/` for admin features

## ✅ Feature Checklist

Your template includes:

- ✅ Authentication (login/register/logout)
- ✅ Role-based access control (admin/user)
- ✅ Protected routes
- ✅ Forms with validation (Zod)
- ✅ Data tables (sorting, filtering, search)
- ✅ API integration (Axios)
- ✅ State management (TanStack Query)
- ✅ Responsive design
- ✅ Dark mode support
- ✅ 125+ UI components
- ✅ Admin dashboard
- ✅ Charts and analytics
- ✅ TypeScript types
- ✅ Mock API endpoints
- ✅ Complete documentation

## 🔗 Key Files

```
Authentication
├── /app/_auth/login/page.tsx        ← Login form
├── /app/_auth/register/page.tsx     ← Sign up form
└── /lib/stores/auth.tsx             ← Auth context

User Pages
├── /app/_client/dashboard/page.tsx  ← User dashboard
└── /app/page.tsx                    ← Homepage

Admin Pages
├── /app/_admin/users/page.tsx       ← Users table
└── /app/_admin/analytics/page.tsx   ← Analytics

Components
├── /components/forms/DynamicForm.tsx     ← Reusable form
├── /components/tables/DataTable.tsx      ← Reusable table
└── /components/layouts/MainLayout.tsx    ← Main layout

Core Files
├── /lib/api/client.ts               ← HTTP client
├── /lib/hooks/index.ts              ← Custom hooks
└── /lib/types/index.ts              ← TypeScript types

API Routes
└── /app/api/auth/                   ← Auth endpoints
    ├── login/route.ts
    ├── register/route.ts
    ├── me/route.ts
    └── logout/route.ts
```

## 🎓 Learning Path

**Day 1: Explore**
- [ ] Read SETUP.md
- [ ] Run `pnpm dev`
- [ ] Test all user flows
- [ ] Browse the codebase

**Day 2: Understand**
- [ ] Read DEVELOPMENT.md
- [ ] Review code examples
- [ ] Trace auth flow
- [ ] Check data flow

**Day 3: Build**
- [ ] Create a new page
- [ ] Add a new form
- [ ] Create an API endpoint
- [ ] Display data in a table

**Day 4: Connect**
- [ ] Read INTEGRATION.md
- [ ] Choose a database
- [ ] Set up credentials
- [ ] Replace mock auth

**Day 5: Deploy**
- [ ] Push to GitHub
- [ ] Connect to Vercel
- [ ] Set environment variables
- [ ] Deploy!

## 💬 Code Examples

### Access Auth User
```tsx
const { user, logout } = useAuth();
return <div>Welcome {user?.name}</div>;
```

### Fetch Data
```tsx
const { data, isLoading } = useFetch(['users'], '/api/users');
return isLoading ? 'Loading...' : <div>{data}</div>;
```

### Create Form
```tsx
<DynamicForm
  fields={[
    { name: 'email', label: 'Email', type: 'email' }
  ]}
  schema={validationSchema}
  onSubmit={handleSubmit}
/>
```

### Create Table
```tsx
<DataTable
  columns={columns}
  data={data}
  enableSearch={true}
/>
```

### Protect Route
```tsx
if (user?.role !== 'admin') {
  return <div>Access denied</div>;
}
return <AdminContent />;
```

## 🚀 Deploy in 5 Steps

1. Push to GitHub: `git push origin main`
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repo
5. Click "Deploy"

Done! Your app is live 🎉

## 📞 Quick Help

**Stuck?** Check these in order:
1. [SETUP.md#-troubleshooting](./SETUP.md#-troubleshooting)
2. [DEVELOPMENT.md](./DEVELOPMENT.md) (code examples)
3. Terminal output (error messages)
4. Browser console (F12)
5. Official docs (links in README.md)

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Setup and run | 2 minutes |
| Test all flows | 5 minutes |
| Read SETUP.md | 5 minutes |
| Read DEVELOPMENT.md | 15 minutes |
| Add a new page | 10 minutes |
| Add a new form | 10 minutes |
| Add a database | 30 minutes |
| Deploy to Vercel | 10 minutes |

**Total time to production: ~2 hours** ✨

---

**Ready to build?** Start with `pnpm dev` and visit http://localhost:3000!

For detailed guides, see [DOCS.md](./DOCS.md)
