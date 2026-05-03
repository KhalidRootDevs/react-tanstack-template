import React from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Input } from '@/components/ui/input';

export interface TextInputProps extends Omit<FormFieldProps, 'children'> {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  autoComplete?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
}

export function TextInput({
  type = 'text',
  placeholder = '',
  value = '',
  onChange,
  onBlur,
  autoComplete,
  maxLength,
  minLength,
  pattern,
  error,
  disabled,
  ...props
}: TextInputProps) {
  return (
    <FormField error={error} disabled={disabled} {...props}>
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        className={error ? 'border-red-500' : ''}
      />
    </FormField>
  );
}
