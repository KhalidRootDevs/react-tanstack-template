import React from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectInputProps extends Omit<FormFieldProps, 'children'> {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
}

export function SelectInput({
  options,
  value = '',
  onChange,
  onBlur,
  placeholder = 'Select an option...',
  error,
  disabled,
  ...props
}: SelectInputProps) {
  return (
    <FormField error={error} disabled={disabled} {...props}>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger
          onBlur={onBlur}
          className={error ? 'border-red-500' : ''}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
