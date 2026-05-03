'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/stores/auth';
import { MainLayout } from '@/components/layouts/MainLayout';
import { UserDataTable } from '@/components/datatable/examples';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User } from '@/lib/types';

// Mock user data - expanded for better pagination demo
const mockUsers: User[] = [
  {
    id: '1',
    email: 'john@example.com',
    name: 'John Doe',
    role: 'user',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
  },
  {
    id: '2',
    email: 'jane@example.com',
    name: 'Jane Smith',
    role: 'admin',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-22',
  },
  {
    id: '3',
    email: 'bob@example.com',
    name: 'Bob Johnson',
    role: 'user',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-21',
  },
  {
    id: '4',
    email: 'alice@example.com',
    name: 'Alice Williams',
    role: 'user',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-15',
  },
  {
    id: '5',
    email: 'charlie@example.com',
    name: 'Charlie Brown',
    role: 'admin',
    createdAt: '2024-02-05',
    updatedAt: '2024-02-18',
  },
  {
    id: '6',
    email: 'diana@example.com',
    name: 'Diana Prince',
    role: 'user',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-20',
  },
  {
    id: '7',
    email: 'evan@example.com',
    name: 'Evan Davis',
    role: 'user',
    createdAt: '2024-02-12',
    updatedAt: '2024-02-21',
  },
  {
    id: '8',
    email: 'fiona@example.com',
    name: 'Fiona Green',
    role: 'user',
    createdAt: '2024-02-14',
    updatedAt: '2024-02-22',
  },
  {
    id: '9',
    email: 'george@example.com',
    name: 'George Miller',
    role: 'user',
    createdAt: '2024-02-16',
    updatedAt: '2024-02-23',
  },
  {
    id: '10',
    email: 'hannah@example.com',
    name: 'Hannah Lee',
    role: 'user',
    createdAt: '2024-02-18',
    updatedAt: '2024-02-24',
  },
  {
    id: '11',
    email: 'isaac@example.com',
    name: 'Isaac Newton',
    role: 'admin',
    createdAt: '2024-02-20',
    updatedAt: '2024-02-25',
  },
  {
    id: '12',
    email: 'julia@example.com',
    name: 'Julia Roberts',
    role: 'user',
    createdAt: '2024-02-22',
    updatedAt: '2024-02-26',
  },
];

export default function UsersPage() {
  const { user, isLoading } = useAuth();
  const [data] = useState<User[]>(mockUsers);

  const handleEdit = (user: User) => {
    console.log('Edit user:', user);
  };

  const handleDelete = (user: User) => {
    console.log('Delete user:', user);
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </MainLayout>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-red-600">Access denied. Admin role required.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Users Management</h1>
            <p className="text-muted-foreground mt-2">
              Manage and monitor all users in the system. Use search, filters, and pagination to find users.
            </p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Add User
          </Button>
        </div>

        <Card className="p-6">
          <UserDataTable
            data={data}
            isLoading={false}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </Card>
      </div>
    </MainLayout>
  );
}
