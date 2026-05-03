import React, { useState } from 'react';
import { FormField, FormFieldProps } from '../base/FormField';
import { Button } from '@/components/ui/button';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  Code,
} from 'lucide-react';

export interface RichTextInputProps extends Omit<FormFieldProps, 'children'> {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export function RichTextInput({
  placeholder = 'Enter text...',
  value = '',
  onChange,
  onBlur,
  error,
  disabled,
  ...props
}: RichTextInputProps) {
  const applyFormat = (tag: string) => {
    const textarea = document.querySelector('[data-richtext]') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end) || 'text';
    const beforeText = value.substring(0, start);
    const afterText = value.substring(end);

    let formatted = '';
    switch (tag) {
      case 'bold':
        formatted = `${beforeText}**${selectedText}**${afterText}`;
        break;
      case 'italic':
        formatted = `${beforeText}*${selectedText}*${afterText}`;
        break;
      case 'underline':
        formatted = `${beforeText}<u>${selectedText}</u>${afterText}`;
        break;
      case 'link':
        formatted = `${beforeText}[${selectedText}](url)${afterText}`;
        break;
      case 'code':
        formatted = `${beforeText}\`${selectedText}\`${afterText}`;
        break;
      case 'list':
        formatted = `${beforeText}\n- ${selectedText}\n${afterText}`;
        break;
      case 'ordered':
        formatted = `${beforeText}\n1. ${selectedText}\n${afterText}`;
        break;
    }

    onChange?.(formatted);
    textarea.focus();
  };

  return (
    <FormField error={error} disabled={disabled} {...props}>
      <div className="space-y-2 border rounded-md overflow-hidden">
        <div className="flex flex-wrap gap-1 p-2 bg-muted border-b">
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('bold')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <Bold size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('italic')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <Italic size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('underline')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <Underline size={16} />
          </Button>
          <div className="w-px bg-border" />
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('link')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <Link2 size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('code')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <Code size={16} />
          </Button>
          <div className="w-px bg-border" />
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('list')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <List size={16} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => applyFormat('ordered')}
            disabled={disabled}
            type="button"
            className="w-auto h-auto p-1"
          >
            <ListOrdered size={16} />
          </Button>
        </div>
        <textarea
          data-richtext
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          rows={6}
          className="w-full px-3 py-2 border-0 focus:outline-none resize-none font-mono text-sm"
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2">
        Supports Markdown: **bold** *italic* `code` [link](url)
      </p>
    </FormField>
  );
}
