# DataTable System

A comprehensive, production-ready datatable system built with TanStack Table, featuring URL-based pagination, filtering, and sorting.

## Features

- **URL Query Parameters**: All state (page, pageSize, search, sort) is persisted in URL for shareable links
- **Client-Side Pagination**: Efficient pagination with configurable page sizes
- **Global Search**: Search across all columns
- **Column Sorting**: Click headers to sort ascending/descending
- **Responsive Design**: Works on all screen sizes
- **Accessible**: Full keyboard navigation and ARIA labels
- **TypeScript**: Full type safety

## Structure

```
datatable/
├── hooks/
│   ├── useTableParams.ts    # URL query parameter management
│   ├── useTableState.ts     # Data filtering & pagination logic
│   └── index.ts
├── utils/
│   ├── DataTablePagination.tsx  # Pagination controls
│   ├── DataTableSearch.tsx      # Search input with debounce
│   ├── DataTableHeader.tsx      # Sortable column headers
│   └── index.ts
├── examples/
│   ├── UserDataTable.tsx    # User table example
│   └── index.ts
├── DataTable.tsx            # Main component
└── README.md
```

## Quick Start

### Using the DataTable Component

```tsx
import { DataTable } from '@/components/datatable';
import { ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
];

export function MyTable() {
  return (
    <DataTable
      columns={columns}
      data={users}
      pageSize={10}
      enableSearch={true}
      enableColumnSorting={true}
    />
  );
}
```

### Using the UserDataTable Example

```tsx
import { UserDataTable } from '@/components/datatable/examples';
import { User } from '@/lib/types';

export function UsersPage() {
  const users: User[] = [...];

  return (
    <UserDataTable
      data={users}
      onEdit={(user) => console.log('Edit:', user)}
      onDelete={(user) => console.log('Delete:', user)}
    />
  );
}
```

## Hooks

### useTableParams

Manages table state via URL query parameters.

```tsx
const {
  page,           // Current page (1-indexed)
  pageSize,       // Items per page
  search,         // Search query
  sortBy,         // Column to sort by
  sortOrder,      // 'asc' | 'desc'
  setPage,        // Function to set page
  setPageSize,    // Function to set page size
  setSearch,      // Function to set search
  setSort,        // Function to set sort
  resetFilters,   // Function to reset all filters
} = useTableParams(defaultPageSize);
```

### useTableState

Handles filtering, sorting, and pagination of data.

```tsx
const {
  filteredData,         // Paginated data for current page
  paginationInfo,       // Pagination metadata
} = useTableState(data, params);

// paginationInfo structure:
{
  pageIndex,        // 0-indexed
  pageSize,
  total,            // Total items
  pageCount,
  hasNextPage,
  hasPreviousPage,
  startIndex,       // For "showing X to Y"
  endIndex,
}
```

## URL Query Parameters

The datatable automatically syncs state to the URL:

```
/users?page=2&pageSize=25&search=john&sortBy=name&sortOrder=asc
```

- **page**: Current page (1-indexed, default: 1)
- **pageSize**: Items per page (default: 10)
- **search**: Search query
- **sortBy**: Column ID to sort by
- **sortOrder**: 'asc' or 'desc'

Share a URL to share the exact table state with others!

## Components

### DataTable

Main table component combining all features.

**Props:**
- `columns`: TanStack column definitions
- `data`: Array of items to display
- `pageSize?`: Items per page (default: 10)
- `isLoading?`: Show loading state
- `enableSearch?`: Show search input (default: true)
- `searchPlaceholder?`: Search input placeholder
- `pageSizeOptions?`: Available page sizes (default: [10, 25, 50, 100])
- `enableColumnSorting?`: Allow sorting (default: true)

### DataTablePagination

Pagination controls component.

- First, Previous, Next, Last page buttons
- Current page indicator
- Page size selector

### DataTableSearch

Search input component with debounce.

- Auto-focus support
- Clear button
- Enter key to search
- Blur to commit changes

### DataTableHeader

Sortable column header component.

- Click to sort (asc → desc → none)
- Visual sort indicators
- Hover effects

## Creating a Custom DataTable

```tsx
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/datatable';

interface Product {
  id: string;
  name: string;
  price: number;
  status: 'active' | 'inactive';
}

const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Product Name',
  },
  {
    accessorKey: 'price',
    header: 'Price',
    cell: (info) => `$${info.getValue()}`,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => {
      const status = info.getValue() as string;
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          status === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {status}
        </span>
      );
    },
  },
];

export function ProductsTable({ products }: { products: Product[] }) {
  return (
    <DataTable
      columns={columns}
      data={products}
      pageSize={25}
      searchPlaceholder="Search products..."
    />
  );
}
```

## Advanced Usage

### Disabling Features

```tsx
<DataTable
  columns={columns}
  data={data}
  enableSearch={false}           // Hide search
  enableColumnSorting={false}    // Disable sorting
/>
```

### Custom Page Sizes

```tsx
<DataTable
  columns={columns}
  data={data}
  pageSizeOptions={[5, 10, 20]}
/>
```

### With Loading State

```tsx
<DataTable
  columns={columns}
  data={data}
  isLoading={isLoading}
/>
```

## Performance

- **Client-side filtering**: Great for < 10k items
- **URL persistence**: Efficient browser history
- **Memoized data**: Prevents unnecessary re-renders
- **TanStack Table**: Battle-tested, optimized library

For larger datasets, consider:
1. Server-side pagination (modify `useTableParams` to support server queries)
2. Virtual scrolling (integrate with `@tanstack/react-virtual`)
3. Lazy loading (fetch data as user scrolls)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-friendly
- Keyboard accessible (WCAG AA)

## License

Part of the TanStack Starter template.
