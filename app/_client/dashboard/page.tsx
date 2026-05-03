'use client';

import React from 'react';
import { useAuth } from '@/lib/stores/auth';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Card } from '@/components/ui/card';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 190 },
  { name: 'Jun', value: 239 },
];

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Total Users
            </div>
            <div className="text-3xl font-bold text-foreground">1,234</div>
            <div className="text-xs text-muted-foreground mt-2">
              +2.5% from last month
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Active Sessions
            </div>
            <div className="text-3xl font-bold text-foreground">456</div>
            <div className="text-xs text-muted-foreground mt-2">
              Currently online
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Revenue
            </div>
            <div className="text-3xl font-bold text-foreground">$12,450</div>
            <div className="text-xs text-muted-foreground mt-2">
              +12% from last month
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Activity Chart
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Getting Started
          </h2>
          <div className="space-y-3 text-sm">
            <p className="text-foreground">
              ✓ Authentication setup with Auth Context
            </p>
            <p className="text-foreground">
              ✓ TanStack Query for server state management
            </p>
            <p className="text-foreground">
              ✓ TanStack Form with Zod validation
            </p>
            <p className="text-foreground">
              ✓ TanStack Table for data management
            </p>
            <p className="text-foreground">
              ✓ Responsive layout with dark mode support
            </p>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
