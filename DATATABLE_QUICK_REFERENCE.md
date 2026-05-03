# DataTable - Quick Reference Card

## Installation

Already installed! Just import:

```tsx
import { DataTable } from '@/components/datatable';
```

## Minimal Example

```tsx
'use client';

import { DataTable } from '@/components/datatable';
import { ColumnDef } from '@tanstack/react-table';

interface Item {
  id: string;
  name: string;
  email: string;
}

const columns: ColumnDef<Item>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
];

export function MyTable({ items }: { items: Item[] }) {
  return <DataTable columns={columns} data={items} />;
}
```

## Pre-built Example

```tsx
'use client';

import { UserDataTable } from '@/components/datatable/examples';
import { User } from '@/lib/types';

export function UsersPage({ users }: { users: User[] }) {
  return (
    <UserDataTable
      data={users}
      onEdit={(user) => console.log('Edit:', user)}
      onDelete={(user) => console.log('Delete:', user)}
    />
  );
}
```

## Props

| Prop | Type | Default |
|------|------|---------|
| `columns` | `ColumnDef<T>[]` | Required |
| `data` | `T[]` | Required |
| `pageSize` | `number` | `10` |
| `isLoading` | `boolean` | `false` |
| `enableSearch` | `boolean` | `true` |
| `searchPlaceholder` | `string` | `'Search...'` |
| `pageSizeOptions` | `number[]` | `[10, 25, 50, 100]` |
| `enableColumnSorting` | `boolean` | `true` |

## Features

✅ **Search** - Searches all columns  
✅ **Pagination** - Configurable page sizes  
✅ **Sorting** - Click headers to sort  
✅ **URL State** - All state in query params  
✅ **Shareable** - Copy URL to share state  
✅ **Responsive** - Mobile friendly  
✅ **Accessible** - WCAG AA compliant  

## URL Examples

```
/page                                    # Default: page 1, size 10
/page?search=john                        # Filter by "john"
/page?page=2                             # Go to page 2
/page?pageSize=25                        # Show 25 per page
/page?sortBy=name&sortOrder=asc          # Sort by name A→Z
/page?search=john&page=2&sortBy=email    # Combined filters
```

## Advanced: Custom Hooks

```tsx
'use client';

import { useTableParams, useTableState } from '@/components/datatable/hooks';

export function CustomTable({ data }) {
  const params = useTableParams(10);
  const { filteredData, paginationInfo } = useTableState(data, params);

  return (
    <div>
      <input
        value={params.search}
        onChange={(e) => params.setSearch(e.target.value)}
      />
      {/* Render filteredData */}
    </div>
  );
}
```

## Common Tasks

### Disable Search
```tsx
<DataTable columns={cols} data={data} enableSearch={false} />
```

### Disable Sorting
```tsx
<DataTable columns={cols} data={data} enableColumnSorting={false} />
```

### Custom Page Sizes
```tsx
<DataTable columns={cols} data={data} pageSizeOptions={[5, 20, 50]} />
```

### Custom Search Placeholder
```tsx
<DataTable columns={cols} data={data} searchPlaceholder="Search users..." />
```

## Column Definition Examples

### Simple Text
```tsx
{ accessorKey: 'name', header: 'Name' }
```

### Formatted Value
```tsx
{
  accessorKey: 'price',
  header: 'Price',
  cell: (info) => `$${info.getValue()?.toFixed(2)}`
}
```

### Custom Element
```tsx
{
  accessorKey: 'status',
  header: 'Status',
  cell: (info) => (
    <span className="px-2 py-1 rounded bg-green-100 text-green-800">
      {info.getValue()}
    </span>
  )
}
```

### With Row Data
```tsx
{
  id: 'actions',
  header: 'Actions',
  cell: (info) => {
    const item = info.row.original;
    return (
      <button onClick={() => handleEdit(item)}>
        Edit
      </button>
    );
  }
}
```

## Hooks Reference

### useTableParams

```tsx
const params = useTableParams(defaultPageSize);

// Read
params.page           // Number
params.pageSize       // Number
params.search         // String
params.sortBy         // String | undefined
params.sortOrder      // 'asc' | 'desc' | undefined

// Write
params.setPage(2)
params.setPageSize(25)
params.setSearch('john')
params.setSort('name', 'asc')
params.resetFilters()
```

### useTableState

```tsx
const { filteredData, paginationInfo } = useTableState(data, params);

// filteredData
// → Already paginated, filtered, and sorted

// paginationInfo
paginationInfo.pageIndex       // 0-based
paginationInfo.pageSize        // Items per page
paginationInfo.total           // Total items
paginationInfo.pageCount       // Total pages
paginationInfo.hasNextPage     // Boolean
paginationInfo.hasPreviousPage // Boolean
paginationInfo.startIndex      // For "Showing X to Y"
paginationInfo.endIndex        // For "Showing X to Y"
```

## Imports

```tsx
// Main component
import { DataTable } from '@/components/datatable';

// Hooks
import { useTableParams, useTableState } from '@/components/datatable/hooks';

// Utils
import {
  DataTablePagination,
  DataTableSearch,
  DataTableHeader,
} from '@/components/datatable/utils';

// Examples
import { UserDataTable } from '@/components/datatable/examples';

// Types
import { TableParams, PaginationInfo } from '@/components/datatable/hooks';
```

## Real-World Example

```tsx
'use client';

import { DataTable } from '@/components/datatable';
import { ColumnDef } from '@tanstack/react-table';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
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
  {
    accessorKey: 'inStock',
    header: 'Availability',
    cell: (info) => (
      <span className={info.getValue() ? 'text-green-600' : 'text-red-600'}>
        {info.getValue() ? 'In Stock' : 'Out of Stock'}
      </span>
    ),
  },
];

export function ProductsTable({ products }: { products: Product[] }) {
  return (
    <DataTable
      columns={columns}
      data={products}
      pageSize={20}
      searchPlaceholder="Search products..."
    />
  );
}
```

## Documentation

- **Full guide**: `DATATABLE_GUIDE.md`
- **Implementation**: `DATATABLE_IMPLEMENTATION.md`
- **Changes**: `DATATABLE_CHANGES.md`
- **Component docs**: `components/datatable/README.md`

## Live Example

See `/admin/users` page for a working example with 12 sample users.

