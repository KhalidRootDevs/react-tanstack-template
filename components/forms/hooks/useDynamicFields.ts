import { useState, useCallback } from 'react';

export interface DynamicField {
  id: string;
  [key: string]: any;
}

export interface UseDynamicFieldsReturn<T extends DynamicField> {
  fields: T[];
  addField: (field: Omit<T, 'id'>) => void;
  removeField: (id: string) => void;
  updateField: (id: string, updates: Partial<T>) => void;
  reorderFields: (from: number, to: number) => void;
  setFields: (fields: T[]) => void;
}

let nextId = 0;

export function useDynamicFields<T extends DynamicField>(
  initialFields: T[] = []
): UseDynamicFieldsReturn<T> {
  const [fields, setFields] = useState<T[]>(
    initialFields.length > 0
      ? initialFields
      : [{ id: String(nextId++), ...({} as T) }]
  );

  const addField = useCallback((field: Omit<T, 'id'>) => {
    setFields((prev) => [
      ...prev,
      { id: String(nextId++), ...field } as T,
    ]);
  }, []);

  const removeField = useCallback((id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const updateField = useCallback((id: string, updates: Partial<T>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  }, []);

  const reorderFields = useCallback((from: number, to: number) => {
    setFields((prev) => {
      const newFields = [...prev];
      const [movedField] = newFields.splice(from, 1);
      newFields.splice(to, 0, movedField);
      return newFields;
    });
  }, []);

  return {
    fields,
    addField,
    removeField,
    updateField,
    reorderFields,
    setFields,
  };
}
