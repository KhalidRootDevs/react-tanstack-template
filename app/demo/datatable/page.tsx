"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserDataTable } from "@/components/datatable/examples";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "@/lib/types";
import { ChevronLeft, Code2, Copy } from "lucide-react";

// Mock user data
const mockUsers: User[] = [
  {
    id: "1",
    email: "john@example.com",
    name: "John Doe",
    role: "user",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    email: "jane@example.com",
    name: "Jane Smith",
    role: "admin",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-22",
  },
  {
    id: "3",
    email: "bob@example.com",
    name: "Bob Johnson",
    role: "user",
    createdAt: "2024-01-20",
    updatedAt: "2024-01-21",
  },
  {
    id: "4",
    email: "alice@example.com",
    name: "Alice Williams",
    role: "user",
    createdAt: "2024-02-01",
    updatedAt: "2024-02-15",
  },
  {
    id: "5",
    email: "charlie@example.com",
    name: "Charlie Brown",
    role: "admin",
    createdAt: "2024-02-05",
    updatedAt: "2024-02-18",
  },
  {
    id: "6",
    email: "diana@example.com",
    name: "Diana Prince",
    role: "user",
    createdAt: "2024-02-10",
    updatedAt: "2024-02-20",
  },
  {
    id: "7",
    email: "evan@example.com",
    name: "Evan Davis",
    role: "user",
    createdAt: "2024-02-12",
    updatedAt: "2024-02-21",
  },
  {
    id: "8",
    email: "fiona@example.com",
    name: "Fiona Green",
    role: "user",
    createdAt: "2024-02-14",
    updatedAt: "2024-02-22",
  },
  {
    id: "9",
    email: "george@example.com",
    name: "George Miller",
    role: "user",
    createdAt: "2024-02-16",
    updatedAt: "2024-02-23",
  },
  {
    id: "10",
    email: "hannah@example.com",
    name: "Hannah Lee",
    role: "user",
    createdAt: "2024-02-18",
    updatedAt: "2024-02-24",
  },
  {
    id: "11",
    email: "isaac@example.com",
    name: "Isaac Newton",
    role: "admin",
    createdAt: "2024-02-20",
    updatedAt: "2024-02-25",
  },
  {
    id: "12",
    email: "julia@example.com",
    name: "Julia Roberts",
    role: "user",
    createdAt: "2024-02-22",
    updatedAt: "2024-02-26",
  },
];

const codeExample = `import { UserDataTable } from '@/components/datatable/examples';
import { User } from '@/lib/types';

export function UsersPage({ users }: { users: User[] }) {
  return (
    <UserDataTable
      data={users}
      isLoading={false}
      onEdit={(user) => console.log('Edit:', user)}
      onDelete={(user) => console.log('Delete:', user)}
    />
  );
}`;

export default function DataTableDemoPage() {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-8">
          <Link href="/demo">
            <Button variant="ghost" size="sm" className="mb-4">
              <ChevronLeft size={16} className="mr-2" />
              Back to Demo
            </Button>
          </Link>

          <div className="space-y-3 mb-8">
            <h1 className="text-4xl font-bold text-foreground">
              DataTable Demo
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Advanced table component with search, filtering, sorting, and
              URL-based pagination. Try searching, sorting columns, and
              navigating pages.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2"
            >
              <Code2 size={16} />
              {showCode ? "Hide" : "Show"} Code
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="flex items-center gap-2"
            >
              <Copy size={16} />
              {copied ? "Copied!" : "Copy Code"}
            </Button>
          </div>
        </div>

        {/* Code Block */}
        {showCode && (
          <Card className="p-4 mb-8 bg-muted/50 border-muted-foreground/20">
            <pre className="text-sm overflow-x-auto">
              <code className="text-foreground">{codeExample}</code>
            </pre>
          </Card>
        )}

        {/* Demo */}
        <Card className="p-6 mb-12">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Sample Users Table
              </h2>
              <p className="text-sm text-muted-foreground">
                Click column headers to sort, use the search box to filter, and
                navigate pages below the table.
              </p>
            </div>
            <UserDataTable
              data={mockUsers}
              isLoading={false}
              onEdit={(user) => console.log("Edit user:", user)}
              onDelete={(user) => console.log("Delete user:", user)}
            />
          </div>
        </Card>

        {/* Features */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">
                  Search All Columns
                </p>
                <p className="text-sm text-muted-foreground">
                  Find users by name, email, or role
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Click to Sort</p>
                <p className="text-sm text-muted-foreground">
                  Sort ascending, descending, or clear
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">
                  Configurable Pagination
                </p>
                <p className="text-sm text-muted-foreground">
                  Choose 10, 25, 50, or 100 items per page
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">
                  URL State Management
                </p>
                <p className="text-sm text-muted-foreground">
                  All filters persist in the URL for sharing
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Action Buttons</p>
                <p className="text-sm text-muted-foreground">
                  Edit and delete buttons in each row
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Responsive Design</p>
                <p className="text-sm text-muted-foreground">
                  Works perfectly on mobile and desktop
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Documentation Link */}
        <Card className="p-6 mb-8 bg-primary/5 border-primary/20">
          <h3 className="font-semibold text-foreground mb-2">
            Want to Learn More?
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Check out the comprehensive documentation for complete API
            reference, customization options, and advanced usage patterns.
          </p>
          <div className="flex gap-2">
            <Link href="/demo">
              <Button variant="outline" size="sm">
                Back to Demos
              </Button>
            </Link>
            <a
              href="https://github.com/KhalidRootDevs/react-tanstack-template"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                View Docs
              </Button>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}
