import React from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Header, flexRender } from '@tanstack/react-table';

interface DataTableHeaderProps<T> {
  header: Header<T, unknown>;
  onSort?: (columnId: string, direction: 'asc' | 'desc' | undefined) => void;
}

export function DataTableHeader<T extends Record<string, any>>({
  header,
  onSort,
}: DataTableHeaderProps<T>) {
  const isSortable = header.column.getCanSort();
  const sortDirection = header.column.getIsSorted();

  const handleSort = () => {
    if (!isSortable || !onSort) return;

    const nextDirection = sortDirection === 'asc' ? 'desc' : sortDirection === 'desc' ? undefined : 'asc';
    onSort(header.column.id, nextDirection);
  };

  return (
    <div
      className={isSortable ? 'cursor-pointer select-none flex items-center gap-2 group' : 'flex items-center gap-2'}
      onClick={handleSort}
    >
      {flexRender(header.column.columnDef.header, header.getContext())}
      {isSortable && (
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          {sortDirection === 'asc' ? (
            <ArrowUp className="w-4 h-4 text-primary" />
          ) : sortDirection === 'desc' ? (
            <ArrowDown className="w-4 h-4 text-primary" />
          ) : (
            <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      )}
    </div>
  );
}
