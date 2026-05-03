'use client';

import React from 'react';
import { useAuth } from '@/lib/stores/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Zap,
  Code2,
  Database,
  BarChart3,
  Shield,
  Rocket,
} from 'lucide-react';

export default function HomePage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <nav className="py-6 flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">TanStack</div>
          <div className="flex gap-4">
            <Link href="/demo">
              <Button variant="outline">View Demos</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="py-20 text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance">
              Modern React Starter
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Built with TanStack ecosystem. Production-ready authentication,
              data management, and UI components.
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/demo">
              <Button size="lg" className="text-base">
                View Demos
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="outline" size="lg" className="text-base">
                Get Started
              </Button>
            </Link>
          </div>
        </div>

        {/* Demo Section */}
        <div className="py-12 mb-8">
          <div className="text-center space-y-6 mb-8">
            <h2 className="text-3xl font-bold text-foreground">See It In Action</h2>
            <p className="text-muted-foreground text-lg">
              Explore our interactive demos of DataTables and Forms
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold text-foreground mb-2">DataTable Demo</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Advanced table with search, filtering, sorting, and pagination. Perfect for managing lists of data.
              </p>
              <Link href="/demo/datatable">
                <Button variant="outline" size="sm">
                  View Demo →
                </Button>
              </Link>
            </Card>
            <Card className="p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-semibold text-foreground mb-2">Forms Demo</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Complete form system with 9 input types, validation, and dynamic fields. Fill out the example form.
              </p>
              <Link href="/demo/forms">
                <Button variant="outline" size="sm">
                  View Demo →
                </Button>
              </Link>
            </Card>
          </div>
        </div>

        {/* Features Grid */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <Zap className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">Fast & Responsive</h3>
            <p className="text-muted-foreground">
              Optimized performance with server-side rendering and client-side
              caching strategies.
            </p>
          </Card>

          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <Code2 className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              TanStack Ecosystem
            </h3>
            <p className="text-muted-foreground">
              Powered by TanStack Router, Query, Form, and Table for modern
              data management.
            </p>
          </Card>

          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <Database className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              API Integration
            </h3>
            <p className="text-muted-foreground">
              Built-in Axios client with interceptors for seamless API
              communication.
            </p>
          </Card>

          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <Shield className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Secure Auth
            </h3>
            <p className="text-muted-foreground">
              Authentication context with role-based access control and secure
              token management.
            </p>
          </Card>

          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <BarChart3 className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Analytics Ready
            </h3>
            <p className="text-muted-foreground">
              Dashboard examples with Recharts visualizations and admin
              analytics pages.
            </p>
          </Card>

          <Card className="p-8 space-y-4 hover:shadow-lg transition">
            <Rocket className="w-12 h-12 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Production Ready
            </h3>
            <p className="text-muted-foreground">
              Fully structured with TypeScript, Tailwind CSS, and best
              practices for scalability.
            </p>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="py-20 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Ready to build something great?
            </h2>
            <p className="text-lg text-muted-foreground">
              Create your account and start building with TanStack today.
            </p>
          </div>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="text-base">
                Get Started Free
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg" className="text-base">
                Explore Demos First
              </Button>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="py-12 border-t border-border text-center text-muted-foreground text-sm">
          <p>
            TanStack Starter Template © 2024 | Built with{' '}
            <a
              href="https://tanstack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              TanStack
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
