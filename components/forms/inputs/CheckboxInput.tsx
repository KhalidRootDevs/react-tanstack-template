import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';

export interface CheckboxInputProps {
  label?: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export function CheckboxInput({
  label,
  description,
  checked = false,
  onChange,
  disabled = false,
  error,
  className = '',
}: CheckboxInputProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-start gap-3">
        <Checkbox
          checked={checked}
          onCheckedChange={onChange}
          disabled={disabled}
          id="checkbox"
          className={error ? 'border-red-500' : ''}
        />
        <div>
          {label && (
            <label
              htmlFor="checkbox"
              className="text-sm font-medium text-foreground cursor-pointer"
            >
              {label}
            </label>
          )}
          {description && !error && (
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          )}
        </div>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
