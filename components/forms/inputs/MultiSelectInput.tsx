import React, { useState } from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface MultiSelectInputProps
  extends Omit<FormFieldProps, 'children'> {
  options: SelectOption[];
  values?: string[];
  onChange?: (values: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

export function MultiSelectInput({
  options,
  values = [],
  onChange,
  placeholder = 'Select options...',
  maxTags,
  error,
  disabled,
  ...props
}: MultiSelectInputProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    if (values.includes(value)) {
      onChange?.(values.filter((v) => v !== value));
    } else if (!maxTags || values.length < maxTags) {
      onChange?.([...values, value]);
    }
  };

  const handleRemove = (value: string) => {
    onChange?.(values.filter((v) => v !== value));
  };

  const selectedLabels = values
    .map((v) => options.find((o) => o.value === v)?.label)
    .filter(Boolean);

  return (
    <FormField error={error} disabled={disabled} {...props}>
      <div className="space-y-2">
        <div className="relative">
          <div
            className={`min-h-10 p-2 border rounded-md bg-background flex flex-wrap gap-1 items-center ${
              error ? 'border-red-500' : 'border-input'
            }`}
            onClick={() => !disabled && setIsOpen(!isOpen)}
          >
            {selectedLabels.length > 0 ? (
              selectedLabels.map((label, idx) => (
                <span
                  key={idx}
                  className="bg-primary/10 text-primary px-2 py-1 rounded text-sm flex items-center gap-1"
                >
                  {label}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(values[idx]);
                    }}
                    className="hover:text-primary/80"
                    disabled={disabled}
                  >
                    <X size={14} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-muted-foreground text-sm">
                {placeholder}
              </span>
            )}
          </div>

          {isOpen && !disabled && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-md shadow-lg z-50 max-h-48 overflow-y-auto">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full text-left px-3 py-2 hover:bg-accent ${
                    values.includes(option.value) ? 'bg-primary/10' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={values.includes(option.value)}
                    onChange={() => {}}
                    className="mr-2"
                    readOnly
                  />
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </FormField>
  );
}
