'use client';

import React, { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import { useTableParams } from './hooks/useTableParams';
import { useTableState } from './hooks/useTableState';
import { DataTablePagination, DataTableSearch, DataTableHeader } from './utils';

interface DataTableProps<T extends Record<string, any>> {
  columns: ColumnDef<T>[];
  data: T[];
  pageSize?: number;
  isLoading?: boolean;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  pageSizeOptions?: number[];
  enableColumnSorting?: boolean;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  pageSize = 10,
  isLoading = false,
  enableSearch = true,
  searchPlaceholder = 'Search...',
  pageSizeOptions = [10, 25, 50, 100],
  enableColumnSorting = true,
}: DataTableProps<T>) {
  const params = useTableParams(pageSize);
  const { filteredData, paginationInfo } = useTableState(data, params);

  const tableData = useMemo(() => filteredData, [filteredData]);

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const handleSort = (columnId: string, direction: 'asc' | 'desc' | undefined) => {
    if (!enableColumnSorting) return;
    params.setSort(direction ? columnId : undefined, direction);
  };

  return (
    <div className="space-y-4 w-full">
      {/* Search Bar */}
      {enableSearch && (
        <DataTableSearch
          value={params.search}
          onChange={params.setSearch}
          placeholder={searchPlaceholder}
          isLoading={isLoading}
        />
      )}

      {/* Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 text-left text-sm font-semibold text-foreground"
                  >
                    {header.isPlaceholder ? null : (
                      <DataTableHeader
                        header={header}
                        onSort={enableColumnSorting ? handleSort : undefined}
                      />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Loading...
                </td>
              </tr>
            ) : paginationInfo.total === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  {params.search ? 'No results found' : 'No data available'}
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border hover:bg-muted/50 transition"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-4 py-3 text-sm text-foreground"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {paginationInfo.total > 0 && (
        <DataTablePagination
          paginationInfo={paginationInfo}
          onPageChange={params.setPage}
          onPageSizeChange={params.setPageSize}
          pageSizeOptions={pageSizeOptions}
        />
      )}
    </div>
  );
}
