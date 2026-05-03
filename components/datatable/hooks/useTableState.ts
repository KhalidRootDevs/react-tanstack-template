'use client';

import { useMemo } from 'react';
import { TableParams } from './useTableParams';

export interface PaginationInfo {
  pageIndex: number;
  pageSize: number;
  total: number;
  pageCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startIndex: number;
  endIndex: number;
}

export function useTableState<T extends Record<string, any>>(
  data: T[],
  params: TableParams
): {
  filteredData: T[];
  paginationInfo: PaginationInfo;
} {
  return useMemo(() => {
    // Filter data based on search
    let filtered = data;
    if (params.search) {
      const searchLower = params.search.toLowerCase();
      filtered = data.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(searchLower)
        )
      );
    }

    // Sort data if sortBy is specified
    if (params.sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[params.sortBy!];
        const bValue = b[params.sortBy!];

        if (aValue === bValue) return 0;

        const comparison = aValue < bValue ? -1 : 1;
        return params.sortOrder === 'desc' ? -comparison : comparison;
      });
    }

    // Calculate pagination
    const total = filtered.length;
    const pageSize = params.pageSize;
    const pageIndex = params.page - 1;
    const pageCount = Math.ceil(total / pageSize);

    const startIndex = pageIndex * pageSize;
    const endIndex = Math.min(startIndex + pageSize, total);

    const paginatedData = filtered.slice(startIndex, endIndex);

    return {
      filteredData: paginatedData,
      paginationInfo: {
        pageIndex,
        pageSize,
        total,
        pageCount,
        hasNextPage: pageIndex < pageCount - 1,
        hasPreviousPage: pageIndex > 0,
        startIndex,
        endIndex,
      },
    };
  }, [data, params]);
}
