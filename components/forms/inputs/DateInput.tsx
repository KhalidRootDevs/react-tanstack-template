import React from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Input } from '@/components/ui/input';

export interface DateInputProps extends Omit<FormFieldProps, 'children'> {
  type?: 'date' | 'datetime-local' | 'time' | 'month';
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  min?: string;
  max?: string;
}

export function DateInput({
  type = 'date',
  value = '',
  onChange,
  onBlur,
  min,
  max,
  error,
  disabled,
  ...props
}: DateInputProps) {
  return (
    <FormField error={error} disabled={disabled} {...props}>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        disabled={disabled}
        min={min}
        max={max}
        className={error ? 'border-red-500' : ''}
      />
    </FormField>
  );
}
