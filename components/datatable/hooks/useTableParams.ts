'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export interface TableParams {
  page: number;
  pageSize: number;
  search: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export function useTableParams(defaultPageSize = 10) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const pageSize = Math.max(1, parseInt(searchParams.get('pageSize') || String(defaultPageSize), 10));
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sortBy') || undefined;
  const sortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || undefined;

  const updateParams = useCallback(
    (updates: Partial<TableParams>) => {
      const params = new URLSearchParams(searchParams.toString());

      if (updates.page !== undefined) {
        params.set('page', String(updates.page));
      }
      if (updates.pageSize !== undefined) {
        params.set('pageSize', String(updates.pageSize));
      }
      if (updates.search !== undefined) {
        params.set('search', updates.search);
        params.set('page', '1'); // Reset to first page on search
      }
      if (updates.sortBy !== undefined) {
        updates.sortBy ? params.set('sortBy', updates.sortBy) : params.delete('sortBy');
      }
      if (updates.sortOrder !== undefined) {
        updates.sortOrder ? params.set('sortOrder', updates.sortOrder) : params.delete('sortOrder');
      }

      const queryString = params.toString();
      router.push(queryString ? `?${queryString}` : '');
    },
    [router, searchParams]
  );

  const setPage = useCallback(
    (page: number) => updateParams({ page }),
    [updateParams]
  );

  const setPageSize = useCallback(
    (pageSize: number) => updateParams({ pageSize, page: 1 }),
    [updateParams]
  );

  const setSearch = useCallback(
    (search: string) => updateParams({ search }),
    [updateParams]
  );

  const setSort = useCallback(
    (sortBy: string | undefined, sortOrder?: 'asc' | 'desc') => {
      updateParams({ sortBy, sortOrder });
    },
    [updateParams]
  );

  const resetFilters = useCallback(() => {
    router.push('');
  }, [router]);

  return {
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
    updateParams,
    setPage,
    setPageSize,
    setSearch,
    setSort,
    resetFilters,
  };
}
