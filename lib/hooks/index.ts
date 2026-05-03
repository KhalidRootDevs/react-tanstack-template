import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "../api/client";

// Generic fetch hook
export function useFetch<T>(
  key: string[],
  url: string,
  enabled: boolean = true,
  staleTime: number = 5 * 60 * 1000,
) {
  return useQuery({
    queryKey: key,
    queryFn: () => apiClient.get<T>(url),
    enabled,
    staleTime,
  });
}

// Generic mutation hook
export function useMutate<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  onSuccess?: (data: TData) => void,
  onError?: (error: any) => void,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      queryClient.invalidateQueries();
      onSuccess?.(data);
    },
    onError,
  });
}

// Pagination hook
export function usePagination(pageSize: number = 10) {
  const [page, setPage] = React.useState(1);

  return {
    page,
    pageSize,
    setPage,
    offset: (page - 1) * pageSize,
  };
}
