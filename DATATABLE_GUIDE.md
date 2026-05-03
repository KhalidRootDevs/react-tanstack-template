# DataTable System - Complete Guide

## Overview

The new datatable system provides a production-ready solution with URL-based state management, pagination, searching, and sorting—all in one organized folder.

## What Changed

### Old Structure
```
components/tables/
└── DataTable.tsx (all-in-one)
```

### New Structure
```
components/datatable/
├── hooks/
│   ├── useTableParams.ts    # URL parameter management
│   ├── useTableState.ts     # Data filtering & pagination
│   └── index.ts
├── utils/
│   ├── DataTablePagination.tsx
│   ├── DataTableSearch.tsx
│   ├── DataTableHeader.tsx
│   └── index.ts
├── examples/
│   ├── UserDataTable.tsx    # Pre-built user table
│   └── index.ts
├── DataTable.tsx            # Main component
├── index.ts                 # Export everything
└── README.md
```

## Key Features

### 1. URL-Based State Management

All table state is stored in the URL query parameters:

```
?page=2&pageSize=25&search=john&sortBy=name&sortOrder=asc
```

**Benefits:**
- Share exact table state with others via URL
- Browser back/forward navigation works
- Bookmarkable table states
- SEO-friendly (if needed)

### 2. Client-Side Filtering & Pagination

The `useTableState` hook handles:
- **Search**: Filters across all columns
- **Sorting**: Sort by any column ascending/descending
- **Pagination**: Calculates pages, has_next, has_previous

```tsx
const { filteredData, paginationInfo } = useTableState(data, params);

// filteredData is already paginated
// paginationInfo contains metadata for pagination controls
```

### 3. Modular Components

Each part is independent and reusable:

```tsx
// Use the full DataTable
<DataTable columns={cols} data={data} />

// Or use individual components
<DataTableSearch value={search} onChange={setSearch} />
<DataTablePagination paginationInfo={info} onPageChange={setPage} />
<DataTableHeader header={header} onSort={handleSort} />
```

## Usage Examples

### Basic Usage

```tsx
import { DataTable } from '@/components/datatable';

export function MyTable() {
  return (
    <DataTable
      columns={columns}
      data={data}
      pageSize={10}
    />
  );
}
```

### With UserDataTable (Pre-built)

```tsx
import { UserDataTable } from '@/components/datatable/examples';

export function UsersPage() {
  return (
    <UserDataTable
      data={users}
      onEdit={(user) => handleEdit(user)}
      onDelete={(user) => handleDelete(user)}
    />
  );
}
```

### Custom DataTable

```tsx
import { DataTable } from '@/components/datatable';
import { ColumnDef } from '@tanstack/react-table';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Product',
  },
  {
    accessorKey: 'price',
    header: 'Price',
    cell: (info) => `$${(info.getValue() as number).toFixed(2)}`,
  },
  {
    accessorKey: 'category',
    header: 'Category',
  },
];

export function ProductsPage({ products }: { products: Product[] }) {
  return (
    <DataTable
      columns={columns}
      data={products}
      pageSize={25}
      searchPlaceholder="Search products..."
      enableColumnSorting={true}
    />
  );
}
```

### Advanced: Using Hooks Directly

```tsx
'use client';

import { useTableParams, useTableState } from '@/components/datatable/hooks';
import { DataTableSearch, DataTablePagination } from '@/components/datatable/utils';

export function CustomTable() {
  const params = useTableParams(10);
  const { filteredData, paginationInfo } = useTableState(mockData, params);

  return (
    <div className="space-y-4">
      <DataTableSearch
        value={params.search}
        onChange={params.setSearch}
        placeholder="Search..."
      />

      {/* Your custom table rendering */}
      <table>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <DataTablePagination
        paginationInfo={paginationInfo}
        onPageChange={params.setPage}
        onPageSizeChange={params.setPageSize}
      />
    </div>
  );
}
```

## API Reference

### DataTable Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `ColumnDef<T>[]` | Required | TanStack Table column definitions |
| `data` | `T[]` | Required | Array of items to display |
| `pageSize` | `number` | `10` | Initial items per page |
| `isLoading` | `boolean` | `false` | Show loading state |
| `enableSearch` | `boolean` | `true` | Show search input |
| `searchPlaceholder` | `string` | `'Search...'` | Search input placeholder |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` | Available page sizes |
| `enableColumnSorting` | `boolean` | `true` | Allow column sorting |

### useTableParams Hook

```tsx
const {
  page,               // Current page (1-indexed)
  pageSize,           // Items per page
  search,             // Search query
  sortBy,             // Column ID to sort by
  sortOrder,          // 'asc' | 'desc'
  
  // Functions to update state (automatically updates URL)
  setPage,
  setPageSize,
  setSearch,
  setSort,
  resetFilters,
} = useTableParams(defaultPageSize);
```

### useTableState Hook

```tsx
const {
  filteredData,       // Paginated data for current page
  paginationInfo,     // Pagination metadata
} = useTableState(data, params);

// paginationInfo structure:
{
  pageIndex,          // 0-indexed
  pageSize,
  total,              // Total items (before pagination)
  pageCount,          // Total pages
  hasNextPage,        // Boolean
  hasPreviousPage,    // Boolean
  startIndex,         // For "Showing X to Y"
  endIndex,           // For "Showing X to Y"
}
```

## URL Query Parameters

The datatable syncs these parameters:

| Parameter | Type | Example |
|-----------|------|---------|
| `page` | number | `?page=2` |
| `pageSize` | number | `?pageSize=25` |
| `search` | string | `?search=john` |
| `sortBy` | string | `?sortBy=name` |
| `sortOrder` | `'asc' \| 'desc'` | `?sortOrder=desc` |

**Example URL:**
```
/admin/users?page=2&pageSize=25&search=john&sortBy=createdAt&sortOrder=desc
```

## Creating Custom DataTables

### Step 1: Define Your Type

```tsx
interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}
```

### Step 2: Define Columns

```tsx
import { ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: 'orderNumber',
    header: 'Order #',
    cell: (info) => `#${info.getValue()}`,
  },
  {
    accessorKey: 'customerName',
    header: 'Customer',
  },
  {
    accessorKey: 'total',
    header: 'Total',
    cell: (info) => `$${(info.getValue() as number).toFixed(2)}`,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => {
      const status = info.getValue() as string;
      const statusClass = {
        pending: 'bg-yellow-100 text-yellow-800',
        completed: 'bg-green-100 text-green-800',
        cancelled: 'bg-red-100 text-red-800',
      };
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${statusClass[status]}`}>
          {status}
        </span>
      );
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Created',
    cell: (info) => new Date(info.getValue() as string).toLocaleDateString(),
  },
];
```

### Step 3: Use in Component

```tsx
import { DataTable } from '@/components/datatable';

export function OrdersPage({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      columns={columns}
      data={orders}
      pageSize={20}
      searchPlaceholder="Search by order number or customer..."
    />
  );
}
```

## Performance Considerations

### For Small to Medium Datasets (< 10k items)

The current client-side approach works great! The datatable efficiently:
- Filters in memory
- Paginates without network calls
- Persists state in URL

### For Large Datasets (> 10k items)

Consider these optimizations:

1. **Server-Side Pagination**
   - Modify `useTableParams` to call an API instead
   - Return only the current page from the server

2. **Virtual Scrolling**
   - Use `@tanstack/react-virtual` for infinite scroll
   - Load more data as user scrolls

3. **Lazy Loading**
   - Implement pagination at the API level
   - Fetch data chunk by chunk

## Examples in the Project

### UserDataTable
Located at: `/components/datatable/examples/UserDataTable.tsx`

Pre-built datatable for users with:
- Name and email display
- Role badge with custom colors
- Formatted date
- Edit and Delete actions
- Full search and pagination

**Usage:**
```tsx
<UserDataTable
  data={users}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>
```

## Migration from Old DataTable

If you have old `<DataTable />` components:

### Before
```tsx
import { DataTable } from '@/components/tables/DataTable';

<DataTable columns={columns} data={data} />
```

### After
```tsx
import { DataTable } from '@/components/datatable';

<DataTable columns={columns} data={data} />
```

The API is 99% compatible! Just update the import path.

## Troubleshooting

### Search not working?

Make sure `enableSearch={true}` (it's on by default):
```tsx
<DataTable columns={cols} data={data} enableSearch={true} />
```

### Sorting not working?

Ensure `enableColumnSorting={true}` (it's on by default):
```tsx
<DataTable columns={cols} data={data} enableColumnSorting={true} />
```

### URL parameters not persisting?

Make sure the page is using `'use client'` directive (datatable needs client-side router):
```tsx
'use client';

export function MyPage() {
  return <DataTable ... />;
}
```

### Data not filtering correctly?

Check that data matches search terms (search is case-insensitive but must match content):
```tsx
// This works - searches all fields
<DataTable columns={cols} data={users} />

// Search finds: "John", "john@example.com", "admin", "2024-01-15", etc.
```

## Best Practices

1. **Always define columns with proper headers**
   ```tsx
   const columns: ColumnDef<User>[] = [
     {
       accessorKey: 'name',
       header: 'Name', // This is required
     },
   ];
   ```

2. **Use proper TanStack types**
   ```tsx
   import { ColumnDef } from '@tanstack/react-table';

   const columns: ColumnDef<MyType>[] = [...]
   ```

3. **Handle large datasets server-side**
   ```tsx
   // For API data, fetch at the page level and pass to datatable
   async function UsersPage() {
     const users = await fetchUsers(); // Server action
     return <DataTable columns={cols} data={users} />;
   }
   ```

4. **Use example components as templates**
   ```tsx
   // Copy UserDataTable and modify for your needs
   // Don't create from scratch
   ```

## Next Steps

- Create custom datatables for other entities (Products, Orders, etc.)
- Add export to CSV feature
- Implement row selection with bulk actions
- Add API integration for server-side pagination
- Customize styling to match your brand

## Support

For more information on TanStack Table, see:
- https://tanstack.com/table/latest
