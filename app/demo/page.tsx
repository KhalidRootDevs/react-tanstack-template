'use client';

import React from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, FormInput, Zap, Code2 } from 'lucide-react';

const demos = [
  {
    title: 'DataTable',
    description: 'Advanced table with search, filtering, sorting, and URL-based pagination. Perfect for displaying lists of data.',
    icon: Table,
    href: '/demo/datatable',
    features: ['Search', 'Sort', 'Pagination', 'URL State', 'Responsive'],
    color: 'from-blue-500/10 to-blue-600/10',
    borderColor: 'border-blue-500/20',
  },
  {
    title: 'Forms',
    description: 'Comprehensive form system with 9 input types, validation, and dynamic fields. Everything you need for any form.',
    icon: FormInput,
    href: '/demo/forms',
    features: ['9 Input Types', 'Validation', 'Dynamic Fields', 'File Upload', 'Type-Safe'],
    color: 'from-purple-500/10 to-purple-600/10',
    borderColor: 'border-purple-500/20',
  },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-12">
          <div className="space-y-4 mb-12">
            <h1 className="text-5xl font-bold text-foreground">Component Demos</h1>
            <p className="text-muted-foreground text-xl max-w-3xl">
              Explore our pre-built components and see them in action. All demos are publicly accessible and fully interactive.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
            <a href="/auth/login">
              <Button>Sign In</Button>
            </a>
          </div>
        </div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {demos.map((demo) => {
            const Icon = demo.icon;
            return (
              <Link key={demo.href} href={demo.href}>
                <Card
                  className={`p-6 h-full hover:shadow-lg transition cursor-pointer bg-gradient-to-br ${demo.color} border-muted-foreground/10 ${demo.borderColor} hover:border-muted-foreground/30`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                    <Button size="sm" variant="ghost" asChild>
                      <span className="text-primary">Explore →</span>
                    </Button>
                  </div>

                  <h2 className="text-2xl font-bold text-foreground mb-2">{demo.title}</h2>
                  <p className="text-muted-foreground mb-6">{demo.description}</p>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">Features:</p>
                      <div className="flex flex-wrap gap-2">
                        {demo.features.map((feature) => (
                          <span
                            key={feature}
                            className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border-emerald-500/20">
            <div className="flex items-start gap-4">
              <Zap className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Fully Featured</h3>
                <p className="text-sm text-muted-foreground">
                  Each component comes with all features you need for production apps. No limitations.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
            <div className="flex items-start gap-4">
              <Code2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Copy Code</h3>
                <p className="text-sm text-muted-foreground">
                  Each demo includes code examples you can copy directly into your project.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Documentation Section */}
        <Card className="p-8 mb-12 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground mb-4">Full Documentation</h2>
            <p className="text-muted-foreground mb-6">
              Beyond these demos, we have comprehensive documentation covering every aspect of our components:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <p className="font-semibold text-foreground">DataTable Guides:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• DATATABLE_GUIDE.md</li>
                  <li>• DATATABLE_IMPLEMENTATION.md</li>
                  <li>• DATATABLE_QUICK_REFERENCE.md</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="font-semibold text-foreground">Forms Guides:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• FORMS_GUIDE.md</li>
                  <li>• FORMS_IMPLEMENTATION_SUMMARY.md</li>
                  <li>• FORMS_QUICK_REFERENCE.md</li>
                </ul>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Check the project root directory for detailed guides, API references, best practices, and more code examples.
            </p>

            <Button asChild>
              <Link href="/">View All Documentation</Link>
            </Button>
          </div>
        </Card>

        {/* Quick Links */}
        <Card className="p-6 mb-12">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/auth/login">
              <Button variant="outline" className="w-full justify-start">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="outline" className="w-full justify-start">
                Create Account
              </Button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="w-full justify-start">
                View on GitHub
              </Button>
            </a>
          </div>
        </Card>

        {/* Footer */}
        <div className="py-12 border-t border-muted-foreground/10">
          <p className="text-center text-muted-foreground text-sm">
            All demos are open to the public. No authentication required. Built with React, TanStack, and Tailwind CSS.
          </p>
        </div>
      </div>
    </div>
  );
}
