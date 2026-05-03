# Forms System - Quick Reference

## All Input Components

```tsx
// Text inputs (text, email, password, number, tel, url)
<TextInput type="email" label="Email" value={val} onChange={set} />

// Single select
<SelectInput 
  label="Country"
  options={[{ value: 'us', label: 'USA' }]}
  value={val}
  onChange={set}
/>

// Multiple select
<MultiSelectInput
  label="Skills"
  options={[{ value: 'react', label: 'React' }]}
  values={vals}
  onChange={set}
/>

// Checkbox
<CheckboxInput
  label="I agree"
  checked={bool}
  onChange={set}
/>

// Switch/Toggle
<SwitchInput
  label="Enable"
  checked={bool}
  onChange={set}
/>

// Textarea
<TextareaInput
  label="Bio"
  value={val}
  onChange={set}
  rows={5}
  maxLength={500}
  showCharCount
/>

// Date/Time/Month
<DateInput
  type="date"  // date | datetime-local | time | month
  value={val}
  onChange={set}
/>

// Rich Text Editor
<RichTextInput
  label="Description"
  value={val}
  onChange={set}
/>

// File Upload
<FileInput
  type="image"  // image | document | any
  value={file}
  onChange={set}
  maxSize={10}  // MB
/>
```

## Dynamic Fields

```tsx
import { useDynamicFields } from '@/components/forms';

const fields = useDynamicFields<Address>([]);

// Add field
fields.addField({ street: '', city: '' });

// Update field
fields.updateField(fieldId, { city: 'NYC' });

// Remove field
fields.removeField(fieldId);

// Get all fields
fields.fields.map(f => ...)

// Reorder
fields.reorderFields(0, 2);
```

## Validation with Zod

```tsx
import { z } from 'zod';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';

// Define schema
const schema = z.object({
  email: z.string().email(),
  age: z.number().min(18),
});

// Create form
const form = useForm({
  defaultValues: { email: '', age: 0 },
  validatorAdapter: zodValidator(),
  onSubmit: async (values) => {
    // Type-safe values
  },
});

// Use in field
<form.Field name="email">
  {(field) => (
    <TextInput
      value={field.state.value}
      onChange={field.handleChange}
      error={field.state.meta.errors[0]}
    />
  )}
</form.Field>
```

## Form Layout

```tsx
import { Card } from '@/components/ui/card';

<Card className="p-6">
  <h2 className="text-lg font-semibold mb-6">Section Title</h2>
  
  <div className="space-y-6">
    {/* Single column */}
    <TextInput ... />
    
    {/* Two columns on medium+ screens */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <TextInput ... />
      <TextInput ... />
    </div>
  </div>
</Card>
```

## Common Patterns

### Conditional Fields
```tsx
<form.Field name="notification">
  {(field) => (
    <>
      <SwitchInput checked={field.state.value} {...} />
      {field.state.value && (
        <TextInput label="Email" {...} />
      )}
    </>
  )}
</form.Field>
```

### Dependent Fields
```tsx
const country = form.getFieldValue('country');

<form.Field name="state">
  {(field) => (
    <SelectInput
      options={getStatesByCountry(country)}
      {...}
    />
  )}
</form.Field>
```

### Dynamic Array with Validation
```tsx
const addresses = useDynamicFields([]);

{addresses.fields.map((addr) => (
  <div key={addr.id} className="p-4 border rounded">
    <TextInput
      value={addr.street}
      onChange={(v) => addresses.updateField(addr.id, { street: v })}
    />
    <button onClick={() => addresses.removeField(addr.id)}>
      Remove
    </button>
  </div>
))}
```

## Pre-built Examples

### UserForm
Full user profile with dynamic addresses
```tsx
import { UserForm } from '@/components/forms/examples';

<UserForm initialData={user} onSubmit={handleSubmit} />
```

### LoginForm
Email + password
```tsx
import { LoginForm } from '@/components/forms/examples';

<LoginForm onSubmit={handleLogin} />
```

### RegisterForm
Email, password, name, terms
```tsx
import { RegisterForm } from '@/components/forms/examples';

<RegisterForm onSubmit={handleRegister} />
```

## Error Handling

```tsx
<form.Field name="email">
  {(field) => (
    <TextInput
      label="Email"
      value={field.state.value}
      onChange={field.handleChange}
      error={field.state.meta.errors[0]}  // Show first error
      required={field.required}
    />
  )}
</form.Field>
```

## Common Props (All Inputs)

```tsx
{
  label?: string;              // Field label
  description?: string;        // Helper text
  error?: string;              // Error message
  required?: boolean;          // Show * indicator
  disabled?: boolean;          // Disable input
  className?: string;          // Extra Tailwind classes
  
  // Value & handlers
  value?: any;
  onChange?: (value) => void;
  onBlur?: () => void;
}
```

## File Types

### Image
```tsx
<FileInput
  type="image"
  accept="image/*"  // PNG, JPG, GIF, WebP
/>
```

### Document
```tsx
<FileInput
  type="document"
  accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.json,.txt"
/>
```

### Any
```tsx
<FileInput type="any" accept="*/*" />
```

## Imports

```tsx
// Inputs
import {
  TextInput,
  SelectInput,
  MultiSelectInput,
  CheckboxInput,
  SwitchInput,
  TextareaInput,
  DateInput,
  RichTextInput,
  FileInput,
} from '@/components/forms';

// Hooks
import { useDynamicFields } from '@/components/forms/hooks';

// Schemas
import { userFormSchema } from '@/components/forms/schemas';

// Examples
import { UserForm, LoginForm, RegisterForm } from '@/components/forms/examples';

// Base
import { FormField } from '@/components/forms/base';
```

## Styling

### Colors
```
text-foreground        // Primary text
text-muted-foreground  // Secondary text
border-input           // Input border
bg-background          // Main background
bg-muted               // Secondary background
text-red-500           // Error color
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <TextInput ... />
  <TextInput ... />
</div>
```

## Real-World Example

```tsx
'use client';

import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { TextInput, SelectInput, CheckboxInput, Button } from '@/components/forms';
import { Card } from '@/components/ui/card';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  country: z.string(),
  subscribe: z.boolean(),
});

export function ContactForm() {
  const form = useForm({
    defaultValues: { name: '', email: '', country: '', subscribe: false },
    validatorAdapter: zodValidator(),
    onSubmit: async (values) => {
      await api.contact(values);
    },
  });

  return (
    <Card className="p-6">
      <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
        <div className="space-y-6">
          <form.Field name="name">
            {(field) => (
              <TextInput
                label="Name"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
                required
              />
            )}
          </form.Field>

          <form.Field name="email">
            {(field) => (
              <TextInput
                label="Email"
                type="email"
                value={field.state.value}
                onChange={field.handleChange}
                error={field.state.meta.errors[0]}
                required
              />
            )}
          </form.Field>

          <form.Field name="country">
            {(field) => (
              <SelectInput
                label="Country"
                options={[
                  { value: 'us', label: 'USA' },
                  { value: 'uk', label: 'UK' },
                ]}
                value={field.state.value}
                onChange={field.handleChange}
              />
            )}
          </form.Field>

          <form.Field name="subscribe">
            {(field) => (
              <CheckboxInput
                label="Subscribe to newsletter"
                checked={field.state.value}
                onChange={field.handleChange}
              />
            )}
          </form.Field>

          <Button type="submit">Send</Button>
        </div>
      </form>
    </Card>
  );
}
```

## Folder Structure

```
components/forms/
├── inputs/          # 9 input components
├── base/            # FormField wrapper
├── hooks/           # useDynamicFields
├── schemas/         # Zod validation
├── examples/        # 3 pre-built forms
├── README.md        # API documentation
└── index.ts         # Central exports
```

## Documentation

- **Full Guide**: `FORMS_GUIDE.md`
- **Implementation**: `FORMS_IMPLEMENTATION_SUMMARY.md`
- **Component Docs**: `components/forms/README.md`
- **Examples**: Check `components/forms/examples/`

## Tips & Tricks

1. Always use `zodValidator()` adapter for form validation
2. Use `form.Field` pattern for TanStack Form integration
3. Show first error with `field.state.meta.errors[0]`
4. Use `useDynamicFields` for arrays of fields
5. Group related fields in `Card` components
6. Use responsive grids for multi-column layouts
7. Disable submit button during async operations
8. Always display validation errors to users
