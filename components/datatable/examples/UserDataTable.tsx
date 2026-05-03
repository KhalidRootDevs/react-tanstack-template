'use client';

import React from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from '../DataTable';
import { User } from '@/lib/types';

interface UserDataTableProps {
  data: User[];
  isLoading?: boolean;
  onEdit?: (user: User) => void;
  onDelete?: (user: User) => void;
}

const createUserColumns = (
  onEdit?: (user: User) => void,
  onDelete?: (user: User) => void
): ColumnDef<User>[] => [
  {
    accessorKey: 'name',
    header: 'Name',
    cell: (info) => (
      <div>
        <p className="font-medium">{info.getValue()}</p>
        <p className="text-xs text-muted-foreground">
          {(info.row.original as User).email}
        </p>
      </div>
    ),
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: (info) => (
      <a
        href={`mailto:${info.getValue()}`}
        className="text-primary hover:underline"
      >
        {info.getValue()}
      </a>
    ),
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: (info) => {
      const role = String(info.getValue());
      return (
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            role === 'admin'
              ? 'bg-purple-500/10 text-purple-600'
              : 'bg-primary/10 text-primary'
          }`}
        >
          {role}
        </span>
      );
    },
  },
  {
    accessorKey: 'createdAt',
    header: 'Joined',
    cell: (info) => (
      <span className="text-sm">
        {new Date(String(info.getValue())).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </span>
    ),
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: (info) => {
      const user = info.row.original;
      return (
        <div className="flex gap-2">
          <button
            onClick={() => onEdit?.(user)}
            className="text-xs px-3 py-1.5 rounded font-medium bg-primary/10 text-primary hover:bg-primary/20 transition"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete?.(user)}
            className="text-xs px-3 py-1.5 rounded font-medium bg-red-500/10 text-red-600 hover:bg-red-500/20 transition"
          >
            Delete
          </button>
        </div>
      );
    },
  },
];

export function UserDataTable({
  data,
  isLoading = false,
  onEdit,
  onDelete,
}: UserDataTableProps) {
  const columns = createUserColumns(onEdit, onDelete);

  return (
    <DataTable
      columns={columns}
      data={data}
      pageSize={10}
      isLoading={isLoading}
      enableSearch={true}
      searchPlaceholder="Search users by name or email..."
      pageSizeOptions={[5, 10, 25, 50]}
      enableColumnSorting={true}
    />
  );
}
