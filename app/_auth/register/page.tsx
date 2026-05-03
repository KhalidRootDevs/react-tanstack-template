'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/stores/auth';
import { AuthLayout } from '@/components/layouts/AuthLayout';
import { RegisterForm } from '@/components/forms/examples';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: {
    email: string;
    password: string;
    name: string;
    acceptTerms: boolean;
  }) => {
    setIsLoading(true);
    try {
      await register(data.email, data.password, data.name);
      router.push('/dashboard');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Sign up to get started"
    >
      <div className="space-y-6">
        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />

        <div className="text-center text-sm">
          <span className="text-muted-foreground">Already have an account? </span>
          <Link
            href="/login"
            className="text-primary hover:underline font-medium"
          >
            Sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
