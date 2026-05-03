'use client';

import React from 'react';
import { useAuth } from '@/lib/stores/auth';
import { MainLayout } from '@/components/layouts/MainLayout';
import { Card } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const lineChartData = [
  { month: 'Jan', users: 400, revenue: 2400 },
  { month: 'Feb', users: 520, revenue: 2210 },
  { month: 'Mar', users: 680, revenue: 2290 },
  { month: 'Apr', users: 890, revenue: 2000 },
  { month: 'May', users: 1050, revenue: 2181 },
  { month: 'Jun', users: 1200, revenue: 2500 },
];

const roleData = [
  { name: 'Admin', value: 5 },
  { name: 'User', value: 95 },
];

const colors = ['#3b82f6', '#ef4444'];

export default function AnalyticsPage() {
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
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-2">
            System-wide statistics and insights
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Total Users
            </div>
            <div className="text-3xl font-bold text-foreground">1,200</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Active Today
            </div>
            <div className="text-3xl font-bold text-foreground">342</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Total Revenue
            </div>
            <div className="text-3xl font-bold text-foreground">$54,230</div>
          </Card>
          <Card className="p-6">
            <div className="text-muted-foreground text-sm font-medium mb-2">
              Conversion Rate
            </div>
            <div className="text-3xl font-bold text-foreground">3.24%</div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Growth Trends
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Users"
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Revenue"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              User Roles Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) =>
                    `${name}: ${value}`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
