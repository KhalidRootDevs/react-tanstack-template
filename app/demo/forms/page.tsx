"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserForm } from "@/components/forms/examples";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Code2, Copy, Tabs } from "lucide-react";

const userFormCode = `import { UserForm } from '@/components/forms/examples';

export function UserPage() {
  const handleSubmit = async (data: UserFormSchema) => {
    await api.updateUser(data);
  };

  return (
    <UserForm
      initialData={userData}
      onSubmit={handleSubmit}
      isLoading={isSubmitting}
    />
  );
}`;

const customFormCode = `import { TextInput, SelectInput, FileInput } from '@/components/forms';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  country: z.string(),
});

export function MyForm() {
  const form = useForm({
    defaultValues: { name: '', email: '', country: '' },
    validatorAdapter: zodValidator(),
    onSubmit: async (values) => {
      console.log(values);
    },
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
      <form.Field name="name">
        {(field) => (
          <TextInput
            label="Name"
            value={field.state.value}
            onChange={field.handleChange}
            error={field.state.meta.errors[0]}
          />
        )}
      </form.Field>
      <button type="submit">Submit</button>
    </form>
  );
}`;

const features = [
  {
    title: "TextInput",
    description: "Text, email, password, number, tel, url",
    types: ["text", "email", "password", "number", "tel", "url"],
  },
  {
    title: "SelectInput",
    description: "Single select dropdown with options",
    types: ["select"],
  },
  {
    title: "MultiSelectInput",
    description: "Multiple select with tag display",
    types: ["multi-select"],
  },
  {
    title: "CheckboxInput",
    description: "Single checkbox with label",
    types: ["checkbox"],
  },
  {
    title: "SwitchInput",
    description: "Toggle switch with label",
    types: ["switch"],
  },
  {
    title: "TextareaInput",
    description: "Multi-line text with char count",
    types: ["textarea"],
  },
  {
    title: "DateInput",
    description: "Date, time, month, datetime picker",
    types: ["date", "time", "month"],
  },
  {
    title: "RichTextInput",
    description: "Text editor with formatting toolbar",
    types: ["richtext"],
  },
  {
    title: "FileInput",
    description: "Drag-drop file upload with preview",
    types: ["image", "document", "any"],
  },
];

export default function FormsDemoPage() {
  const [showCode, setShowCode] = useState(false);
  const [currentCode, setCurrentCode] = useState<"user" | "custom">("user");
  const [copied, setCopied] = useState(false);

  const codeToShow = currentCode === "user" ? userFormCode : customFormCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeToShow);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (data: any) => {
    console.log("Form submitted:", data);
    alert("Form submitted! Check console for data.");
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
            <h1 className="text-4xl font-bold text-foreground">Forms Demo</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Comprehensive form system with 9 input types, validation, and
              dynamic fields. Fill out the form below to see it in action.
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
            <div className="mb-4 flex gap-2">
              <Button
                size="sm"
                variant={currentCode === "user" ? "default" : "outline"}
                onClick={() => setCurrentCode("user")}
              >
                UserForm Example
              </Button>
              <Button
                size="sm"
                variant={currentCode === "custom" ? "default" : "outline"}
                onClick={() => setCurrentCode("custom")}
              >
                Custom Form
              </Button>
            </div>
            <pre className="text-sm overflow-x-auto">
              <code className="text-foreground">{codeToShow}</code>
            </pre>
          </Card>
        )}

        {/* Input Components Reference */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Available Input Components
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-4 border border-muted-foreground/10 rounded-lg hover:border-primary/30 transition"
              >
                <h3 className="font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {feature.types.map((type) => (
                    <span
                      key={type}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Form Demo */}
        <Card className="p-6 mb-8">
          <div className="space-y-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Complete User Form Example
              </h2>
              <p className="text-sm text-muted-foreground">
                This form demonstrates all features: validation, dynamic fields,
                file uploads, and more.
              </p>
            </div>
          </div>
          <UserForm onSubmit={handleSubmit} isLoading={false} />
        </Card>

        {/* Features */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">9 Input Types</p>
                <p className="text-sm text-muted-foreground">
                  Cover all common form input needs
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Zod Validation</p>
                <p className="text-sm text-muted-foreground">
                  Type-safe validation with error messages
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Dynamic Fields</p>
                <p className="text-sm text-muted-foreground">
                  Add/remove fields dynamically (e.g., addresses)
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">File Upload</p>
                <p className="text-sm text-muted-foreground">
                  Support for images, documents, and any files
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">TanStack Form</p>
                <p className="text-sm text-muted-foreground">
                  Powerful form state management
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="text-primary font-bold">✓</div>
              <div>
                <p className="font-medium text-foreground">Fully Accessible</p>
                <p className="text-sm text-muted-foreground">
                  WCAG AA compliant components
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
