# Forms System - Comprehensive Guide

This guide covers the complete forms system with all input types, dynamic fields, validation, and examples.

## Quick Start

### Basic Form with TextInput

```tsx
'use client';

import { TextInput, Button } from '@/components/forms';
import { useState } from 'react';

export function SimpleForm() {
  const [name, setName] = useState('');

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      console.log(name);
    }}>
      <TextInput
        label="Name"
        value={name}
        onChange={setName}
        placeholder="John Doe"
        required
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

## Input Components Reference

### 1. TextInput
For text, email, password, number inputs

```tsx
<TextInput
  label="Email"
  type="email"
  placeholder="user@example.com"
  value={email}
  onChange={setEmail}
  error={errors.email}
  required
/>
```

**Props:**
- `type` - 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
- `placeholder` - Input placeholder
- `value` - Current value
- `onChange` - Change handler
- `error` - Error message
- `disabled` - Disable input
- `maxLength`, `minLength` - Length limits
- `required` - Required indicator

### 2. SelectInput
Single select dropdown

```tsx
<SelectInput
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
  ]}
  value={country}
  onChange={setCountry}
  placeholder="Select a country..."
/>
```

**Props:**
- `options` - Array of `{ value, label, disabled? }`
- `value` - Selected value
- `onChange` - Change handler
- `placeholder` - Default placeholder text

### 3. MultiSelectInput
Multiple select with tags

```tsx
<MultiSelectInput
  label="Skills"
  options={[
    { value: 'react', label: 'React' },
    { value: 'nodejs', label: 'Node.js' },
  ]}
  values={skills}
  onChange={setSkills}
  placeholder="Select skills..."
  maxTags={5}
/>
```

**Props:**
- `options` - Array of options
- `values` - Selected values array
- `onChange` - Change handler
- `maxTags` - Maximum selections allowed

### 4. CheckboxInput
Single checkbox with label

```tsx
<CheckboxInput
  label="I agree to terms"
  description="Please read before proceeding"
  checked={agreed}
  onChange={setAgreed}
/>
```

**Props:**
- `label` - Checkbox label
- `description` - Helper text
- `checked` - Checked state
- `onChange` - Change handler

### 5. SwitchInput
Toggle switch

```tsx
<SwitchInput
  label="Enable Notifications"
  description="Receive email updates"
  checked={enabled}
  onChange={setEnabled}
/>
```

**Props:**
- `label` - Switch label
- `description` - Helper text
- `checked` - Toggle state
- `onChange` - Change handler

### 6. TextareaInput
Multi-line text area

```tsx
<TextareaInput
  label="Bio"
  placeholder="Tell us about yourself..."
  value={bio}
  onChange={setBio}
  rows={5}
  maxLength={500}
  showCharCount
/>
```

**Props:**
- `placeholder` - Placeholder text
- `value` - Current value
- `onChange` - Change handler
- `rows` - Number of rows
- `maxLength` - Character limit
- `showCharCount` - Show character count

### 7. DateInput
Date, time, or datetime picker

```tsx
<DateInput
  label="Date of Birth"
  type="date"
  value={dob}
  onChange={setDob}
  min="1950-01-01"
  max="2020-12-31"
/>
```

**Props:**
- `type` - 'date' | 'datetime-local' | 'time' | 'month'
- `value` - Date value
- `onChange` - Change handler
- `min`, `max` - Date limits

### 8. RichTextInput
Text editor with formatting toolbar

```tsx
<RichTextInput
  label="Description"
  value={description}
  onChange={setDescription}
  placeholder="Support Markdown..."
/>
```

**Features:**
- Bold, Italic, Underline
- Code, Link
- Ordered & unordered lists
- Markdown support

### 9. FileInput
File upload with drag-and-drop

```tsx
<FileInput
  label="Profile Picture"
  type="image"
  accept="image/*"
  maxSize={5}  // MB
  value={file}
  onChange={setFile}
/>
```

**Props:**
- `type` - 'image' | 'document' | 'any'
- `accept` - File type filter
- `multiple` - Allow multiple files
- `maxSize` - Max file size in MB
- `value` - Current file(s)
- `onChange` - Change handler

**File Types:**
- `image` - PNG, JPG, GIF, WebP
- `document` - PDF, Excel, Word, JSON, CSV
- `any` - All file types

## Dynamic Fields

### Using useDynamicFields

For arrays of fields like multiple addresses:

```tsx
'use client';

import { useDynamicFields } from '@/components/forms';
import { TextInput, Button } from '@/components/forms';
import { Trash2, Plus } from 'lucide-react';

interface Address {
  id: string;
  street: string;
  city: string;
  country: string;
}

export function AddressForm() {
  const addresses = useDynamicFields<Address>([]);

  return (
    <>
      {addresses.fields.map((address) => (
        <div key={address.id} className="space-y-3 p-4 border rounded">
          <TextInput
            label="Street"
            value={address.street}
            onChange={(v) =>
              addresses.updateField(address.id, { street: v })
            }
          />
          <TextInput
            label="City"
            value={address.city}
            onChange={(v) =>
              addresses.updateField(address.id, { city: v })
            }
          />
          <TextInput
            label="Country"
            value={address.country}
            onChange={(v) =>
              addresses.updateField(address.id, { country: v })
            }
          />
          <Button
            variant="destructive"
            size="sm"
            onClick={() => addresses.removeField(address.id)}
          >
            <Trash2 size={16} className="mr-2" />
            Remove
          </Button>
        </div>
      ))}

      <Button
        variant="outline"
        onClick={() =>
          addresses.addField({
            street: '',
            city: '',
            country: '',
          })
        }
      >
        <Plus size={16} className="mr-2" />
        Add Address
      </Button>
    </>
  );
}
```

### Hook API

```tsx
const fields = useDynamicFields<T>(initialFields);

// Read
fields.fields          // T[]

// Write
fields.addField(item)           // Add item
fields.removeField(id)          // Remove by id
fields.updateField(id, updates) // Update fields
fields.setFields(array)         // Replace all
fields.reorderFields(from, to)  // Move item
```

## Form Validation with Zod

### Creating Schemas

```tsx
import { z } from 'zod';

const userSchema = z.object({
  name: z.string().min(1, 'Name required'),
  email: z.string().email('Invalid email'),
  age: z.number().min(18, 'Must be 18+'),
  acceptTerms: z.boolean().refine(v => v === true, 'Must accept'),
});

type UserForm = z.infer<typeof userSchema>;
```

### Using with TanStack Form

```tsx
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';

export function MyForm() {
  const form = useForm({
    defaultValues: { name: '', email: '' },
    validatorAdapter: zodValidator(),
    onSubmit: async (values) => {
      // values is type-safe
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
}
```

## Complete Examples

### UserForm Example

The `UserForm` component showcases all features:

```tsx
import { UserForm } from '@/components/forms/examples';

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
}
```

**Features:**
- ✓ Basic info (name, email, phone, date)
- ✓ Bio and about sections
- ✓ Skills selection
- ✓ Theme & language preferences
- ✓ Dynamic addresses (add/remove)
- ✓ File uploads (avatar, resume)
- ✓ Nested validation
- ✓ Full Zod schema

### LoginForm Example

Simple login form:

```tsx
import { LoginForm } from '@/components/forms/examples';

export function LoginPage() {
  const handleSubmit = async (data: LoginData) => {
    await login(data.email, data.password);
  };

  return <LoginForm onSubmit={handleSubmit} isLoading={isLoading} />;
}
```

### RegisterForm Example

Registration with terms acceptance:

```tsx
import { RegisterForm } from '@/components/forms/examples';

export function RegisterPage() {
  const handleSubmit = async (data: RegisterData) => {
    await register(data);
  };

  return <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />;
}
```

## Building Custom Forms

### Step 1: Create Schema

```tsx
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10),
});
```

### Step 2: Create Form Component

```tsx
'use client';

import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { TextInput, TextareaInput, Button } from '@/components/forms';
import { Card } from '@/components/ui/card';

export function ContactForm() {
  const form = useForm({
    defaultValues: { name: '', email: '', message: '' },
    validatorAdapter: zodValidator(),
    onSubmit: async (values) => {
      await sendEmail(values);
    },
  });

  return (
    <Card className="p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
        className="space-y-6"
      >
        <form.Field name="name">
          {(field) => (
            <TextInput
              label="Your Name"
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

        <form.Field name="message">
          {(field) => (
            <TextareaInput
              label="Message"
              value={field.state.value}
              onChange={field.handleChange}
              error={field.state.meta.errors[0]}
              rows={5}
              required
            />
          )}
        </form.Field>

        <Button type="submit">Send Message</Button>
      </form>
    </Card>
  );
}
```

## Styling & Customization

### Available Colors

- `text-foreground` - Primary text
- `text-muted-foreground` - Secondary text
- `border-input` - Input border
- `bg-background` - Primary background
- `bg-muted` - Secondary background
- `text-red-500` - Errors

### Custom Styling

```tsx
<TextInput
  label="Name"
  value={name}
  onChange={setName}
  className="my-custom-class"
/>
```

### Responsive Grids

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <TextInput ... />
  <TextInput ... />
</div>
```

## Best Practices

1. **Always use validation** - Never skip Zod schemas
2. **Show errors** - Display validation messages to users
3. **Group fields** - Use Card components for sections
4. **Responsive design** - Test on mobile and desktop
5. **Loading states** - Disable submit during processing
6. **Accessible labels** - All inputs should have labels
7. **Helpful descriptions** - Use description prop for hints
8. **Type safety** - Use Zod for end-to-end typing

## File Structure Reference

```
components/forms/
├── inputs/
│   ├── TextInput.tsx
│   ├── SelectInput.tsx
│   ├── MultiSelectInput.tsx
│   ├── CheckboxInput.tsx
│   ├── SwitchInput.tsx
│   ├── TextareaInput.tsx
│   ├── DateInput.tsx
│   ├── RichTextInput.tsx
│   ├── FileInput.tsx
│   └── index.ts
├── base/
│   ├── FormField.tsx
│   └── index.ts
├── hooks/
│   ├── useDynamicFields.ts
│   └── index.ts
├── schemas/
│   ├── userSchema.ts
│   └── index.ts
├── examples/
│   ├── UserForm.tsx
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   └── index.ts
├── index.ts
└── README.md
```

## Troubleshooting

### Input not updating
- Check `onChange` is wired correctly
- Ensure `value` matches state

### Validation errors not showing
- Use `zodValidator()` adapter
- Pass `error={field.state.meta.errors[0]}`

### Dynamic fields not working
- Each field needs unique `id`
- Use `addField()`, `removeField()`, `updateField()`

### File upload failing
- Check `accept` prop matches file type
- Verify file size < `maxSize`

## Additional Resources

- **TanStack Form**: https://tanstack.com/form
- **Zod**: https://zod.dev
- **Component README**: `components/forms/README.md`
- **Examples**: Check `components/forms/examples/`
