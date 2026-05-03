# Forms System Documentation

This folder contains a comprehensive, modular forms system built with TanStack Form, Zod validation, and customizable input components.

## Folder Structure

```
forms/
├── inputs/              # All input field components (text, select, file, etc.)
├── base/                # Base components (FormField wrapper)
├── hooks/               # Custom hooks (useDynamicFields)
├── schemas/             # Zod validation schemas
├── examples/            # Pre-built form examples
├── index.ts             # Central exports
└── README.md            # This file
```

## Input Components

### Available Inputs

All input components use the `FormField` wrapper for consistent styling and error handling.

#### 1. **TextInput**
```tsx
import { TextInput } from '@/components/forms';

<TextInput
  label="Email"
  type="email"
  placeholder="your@email.com"
  value={email}
  onChange={setEmail}
  error={errors.email}
  required
/>
```

**Types**: `text`, `email`, `password`, `number`, `tel`, `url`

#### 2. **SelectInput**
```tsx
import { SelectInput } from '@/components/forms';

<SelectInput
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
  ]}
  value={country}
  onChange={setCountry}
/>
```

#### 3. **MultiSelectInput**
```tsx
import { MultiSelectInput } from '@/components/forms';

<MultiSelectInput
  label="Skills"
  options={[
    { value: 'react', label: 'React' },
    { value: 'nodejs', label: 'Node.js' },
  ]}
  values={skills}
  onChange={setSkills}
/>
```

#### 4. **CheckboxInput**
```tsx
import { CheckboxInput } from '@/components/forms';

<CheckboxInput
  label="I agree to terms"
  description="Please read before agreeing"
  checked={agreed}
  onChange={setAgreed}
/>
```

#### 5. **SwitchInput**
```tsx
import { SwitchInput } from '@/components/forms';

<SwitchInput
  label="Enable Notifications"
  description="Receive email updates"
  checked={enabled}
  onChange={setEnabled}
/>
```

#### 6. **TextareaInput**
```tsx
import { TextareaInput } from '@/components/forms';

<TextareaInput
  label="Bio"
  placeholder="Tell us about yourself"
  value={bio}
  onChange={setBio}
  rows={5}
  maxLength={500}
  showCharCount
/>
```

#### 7. **DateInput**
```tsx
import { DateInput } from '@/components/forms';

<DateInput
  label="Date of Birth"
  type="date"  // date, datetime-local, time, month
  value={date}
  onChange={setDate}
/>
```

#### 8. **RichTextInput**
```tsx
import { RichTextInput } from '@/components/forms';

<RichTextInput
  label="Description"
  placeholder="Enter text (supports Markdown)"
  value={text}
  onChange={setText}
/>
```

**Features**: Bold, Italic, Underline, Code, Link, Lists

#### 9. **FileInput**
```tsx
import { FileInput } from '@/components/forms';

<FileInput
  label="Profile Picture"
  type="image"        // image, document, any
  accept="image/*"
  multiple={false}
  maxSize={10}        // MB
  value={file}
  onChange={setFile}
/>
```

**Types**:
- `image` - JPG, PNG, GIF, WebP
- `document` - PDF, Excel, Word, JSON, CSV, Text
- `any` - All file types

## Dynamic Fields with Hooks

### useDynamicFields

For dynamic arrays of fields (like multiple addresses):

```tsx
import { useDynamicFields } from '@/components/forms';

const addresses = useDynamicFields<Address>(initialAddresses);

// Add a new field
addresses.addField({
  street: '',
  city: '',
  country: '',
});

// Update a field
addresses.updateField(fieldId, { city: 'New York' });

// Remove a field
addresses.removeField(fieldId);

// Reorder fields
addresses.reorderFields(0, 2);

// Get all fields
const allFields = addresses.fields;
```

## Validation with Schemas

### Using Zod Schemas

Pre-built schemas are included:

```tsx
import { userFormSchema, addressSchema } from '@/components/forms';
import { z } from 'zod';

// Use existing schema
type UserForm = z.infer<typeof userFormSchema>;

// Or create custom schema
const customSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().min(18),
});
```

## Pre-built Examples

### 1. UserForm
Complete user profile form with:
- Basic info (name, email, phone, DOB)
- Bio and descriptions
- Skills and language preferences
- Dynamic addresses (add/remove/edit multiple)
- File uploads (avatar, resume)
- Toggle preferences (notifications, newsletter)

```tsx
import { UserForm } from '@/components/forms/examples';

<UserForm
  initialData={userData}
  onSubmit={async (data) => {
    await api.updateUser(data);
  }}
  isLoading={isSubmitting}
/>
```

### 2. LoginForm
Simple login form with email and password:

```tsx
import { LoginForm } from '@/components/forms/examples';

<LoginForm
  onSubmit={async (data) => {
    await login(data.email, data.password);
  }}
  isLoading={isLoading}
/>
```

### 3. RegisterForm
User registration with validation:

```tsx
import { RegisterForm } from '@/components/forms/examples';

<RegisterForm
  onSubmit={async (data) => {
    await register(data);
  }}
  isLoading={isLoading}
/>
```

## Building Custom Forms

### Basic Form with TanStack Form

```tsx
'use client';

import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { TextInput } from '@/components/forms';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export function MyForm() {
  const form = useForm({
    defaultValues: { name: '', email: '' },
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
}
```

### Form with Dynamic Fields

```tsx
const { fields, addField, removeField } = useDynamicFields(initialAddresses);

return (
  <>
    {fields.map((field) => (
      <div key={field.id}>
        <TextInput
          value={field.street}
          onChange={(v) => updateField(field.id, { street: v })}
        />
        <button onClick={() => removeField(field.id)}>Remove</button>
      </div>
    ))}
    <button onClick={() => addField({ street: '', city: '' })}>
      Add Address
    </button>
  </>
);
```

## Common Patterns

### Conditional Fields
```tsx
<form.Field name="notification">
  {(field) => (
    <>
      <SwitchInput
        checked={field.state.value}
        onChange={field.handleChange}
      />
      {field.state.value && (
        <TextInput label="Email" {...emailField} />
      )}
    </>
  )}
</form.Field>
```

### Dependent Fields
```tsx
const countryValue = form.getFieldValue('country');

<form.Field name="state">
  {(field) => (
    <SelectInput
      options={getStatesByCountry(countryValue)}
      value={field.state.value}
      onChange={field.handleChange}
    />
  )}
</form.Field>
```

### Async Validation
```tsx
<form.Field
  name="email"
  asyncValidators={[
    async ({ value }) => {
      const exists = await checkEmailExists(value);
      return exists ? 'Email already in use' : undefined;
    },
  ]}
>
  {(field) => <TextInput {...field} />}
</form.Field>
```

## Styling & Customization

### Tailwind Classes Used
- `text-foreground` - Text color
- `text-muted-foreground` - Secondary text
- `border-input` - Input border
- `bg-background`, `bg-muted` - Backgrounds
- `text-red-500` - Error color

### Component Props

All input components accept:
- `label` - Field label (optional)
- `description` - Helper text (optional)
- `error` - Error message (optional)
- `required` - Show required indicator
- `disabled` - Disable input
- `className` - Additional Tailwind classes

## Best Practices

1. **Use FormField wrapper** - All inputs come with built-in styling
2. **Validate early** - Use Zod schemas for type-safe validation
3. **Handle async operations** - Set `isLoading` prop on submit button
4. **Show errors** - Always display validation errors to users
5. **Group related fields** - Use Card components for sections
6. **Responsive layout** - Use `grid grid-cols-1 md:grid-cols-2`
7. **Dynamic fields** - Use `useDynamicFields` for arrays

## Migration Guide

### From Old DynamicForm

Old:
```tsx
<DynamicForm fields={[...]} data={...} onSubmit={...} />
```

New:
```tsx
import { TextInput } from '@/components/forms';
import { useForm } from '@tanstack/react-form';

<form.Field name="email">
  {(field) => (
    <TextInput
      value={field.state.value}
      onChange={field.handleChange}
    />
  )}
</form.Field>
```

## Files Reference

| File | Purpose |
|------|---------|
| `inputs/` | All input field components |
| `base/FormField.tsx` | Field wrapper with label, error, etc. |
| `hooks/useDynamicFields.ts` | Manage dynamic field arrays |
| `schemas/userSchema.ts` | Zod validation schemas |
| `examples/UserForm.tsx` | Complete user profile form |
| `examples/LoginForm.tsx` | Login form example |
| `examples/RegisterForm.tsx` | Registration form example |

## Troubleshooting

### Input not updating
- Ensure `onChange` is properly connected to state
- Check that `value` prop matches state

### Validation not working
- Import `zodValidator` from `@tanstack/zod-form-adapter`
- Pass `validatorAdapter: zodValidator()` to useForm

### Dynamic fields not rendering
- Ensure each field has unique `id`
- Use `setFields` to update all fields at once if needed

### File upload not working
- Check `accept` prop matches file type
- Verify `maxSize` is sufficient
- File must be less than specified size

## API Reference

See individual component files for detailed prop documentation:
- `inputs/TextInput.tsx`
- `inputs/SelectInput.tsx`
- `inputs/FileInput.tsx`
- `base/FormField.tsx`
- `hooks/useDynamicFields.ts`
