'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/stores/auth';
import { Menu, X, LogOut, Home, Users, BarChart3 } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
  showSidebar?: boolean;
}

export function MainLayout({
  children,
  showSidebar = true,
}: MainLayoutProps) {
  const { user, logout, isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      {showSidebar && (
        <div
          className={`${
            sidebarOpen ? 'w-64' : 'w-20'
          } bg-muted border-r border-border transition-all duration-300 flex flex-col`}
        >
          <div className="p-4 flex items-center justify-between">
            {sidebarOpen && (
              <h1 className="text-xl font-bold text-foreground">TanStack App</h1>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-background rounded-lg transition"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          <nav className="flex-1 space-y-2 p-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-background transition text-foreground"
            >
              <Home className="w-5 h-5" />
              {sidebarOpen && <span>Dashboard</span>}
            </Link>
            {user?.role === 'admin' && (
              <>
                <Link
                  href="/admin/users"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-background transition text-foreground"
                >
                  <Users className="w-5 h-5" />
                  {sidebarOpen && <span>Users</span>}
                </Link>
                <Link
                  href="/admin/analytics"
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-background transition text-foreground"
                >
                  <BarChart3 className="w-5 h-5" />
                  {sidebarOpen && <span>Analytics</span>}
                </Link>
              </>
            )}
          </nav>

          <div className="p-4 border-t border-border">
            {sidebarOpen && (
              <div className="text-sm text-muted-foreground mb-3">
                <p className="font-medium text-foreground">{user?.name}</p>
                <p className="text-xs">{user?.email}</p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-background transition text-foreground text-sm"
            >
              <LogOut className="w-4 h-4" />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border bg-background px-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Welcome back, {user?.name}!
          </h2>
        </header>
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
    </div>
  );
}
