import React, { useRef } from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Button } from '@/components/ui/button';
import { Upload, X } from 'lucide-react';

export interface FileInputProps extends Omit<FormFieldProps, 'children'> {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  value?: File | File[] | null;
  onChange?: (files: File | File[] | null) => void;
  type?: 'image' | 'document' | 'any';
}

const ACCEPT_TYPES = {
  image: 'image/*',
  document: '.pdf,.doc,.docx,.xls,.xlsx,.csv,.json,.txt',
  any: '*/*',
};

export function FileInput({
  accept = 'any',
  multiple = false,
  maxSize = 10, // 10MB
  value,
  onChange,
  error,
  disabled,
  ...props
}: FileInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptValue =
    accept === 'any' || accept === 'image' || accept === 'document'
      ? ACCEPT_TYPES[accept as keyof typeof ACCEPT_TYPES]
      : accept;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);

    // Validate file size
    const validFiles = files.filter((file) => {
      const sizeMB = file.size / (1024 * 1024);
      return sizeMB <= maxSize;
    });

    if (validFiles.length === 0 && files.length > 0) {
      console.error(`File size must be less than ${maxSize}MB`);
      return;
    }

    onChange?.(multiple ? validFiles : validFiles[0] || null);
  };

  const handleRemove = () => {
    onChange?.(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getFileArray = () => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  };

  const files = getFileArray();

  return (
    <FormField error={error} disabled={disabled} {...props}>
      <div className="space-y-3">
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
            error
              ? 'border-red-500 bg-red-50/50'
              : 'border-primary/30 hover:border-primary/50 bg-muted/30'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple={multiple}
            accept={acceptValue}
            onChange={handleFileChange}
            disabled={disabled}
            className="hidden"
          />
          <Upload className="mx-auto mb-2 text-muted-foreground" size={32} />
          <p className="text-sm font-medium text-foreground">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-muted-foreground">
            {accept === 'image'
              ? 'PNG, JPG, GIF up to 10MB'
              : accept === 'document'
                ? 'PDF, Excel, JSON, CSV up to 10MB'
                : `Any file up to ${maxSize}MB`}
          </p>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-muted rounded-lg"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newFiles = files.filter((_, i) => i !== idx);
                    onChange?.(multiple ? newFiles : null);
                  }}
                  disabled={disabled}
                  className="ml-2 p-1 hover:bg-background rounded"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </FormField>
  );
}
