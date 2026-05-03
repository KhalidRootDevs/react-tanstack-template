import React from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Textarea } from '@/components/ui/textarea';

export interface TextareaInputProps extends Omit<FormFieldProps, 'children'> {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  rows?: number;
  maxLength?: number;
  minLength?: number;
  showCharCount?: boolean;
}

export function TextareaInput({
  placeholder = '',
  value = '',
  onChange,
  onBlur,
  rows = 4,
  maxLength,
  minLength,
  showCharCount = false,
  error,
  disabled,
  ...props
}: TextareaInputProps) {
  return (
    <FormField error={error} disabled={disabled} {...props}>
      <div className="space-y-1">
        <Textarea
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          rows={rows}
          maxLength={maxLength}
          minLength={minLength}
          className={error ? 'border-red-500' : ''}
        />
        {showCharCount && maxLength && (
          <p className="text-xs text-muted-foreground text-right">
            {value.length} / {maxLength}
          </p>
        )}
      </div>
    </FormField>
  );
}
