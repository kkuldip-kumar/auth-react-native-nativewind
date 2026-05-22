// lib/query/queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      /**
       * staleTime: data is fresh for 5 minutes → no refetch on re-mount.
       * gcTime (formerly cacheTime): keep in memory 10 min after component unmounts.
       */
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: 2,
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,   // auto-refetch when internet restored
    },
    mutations: {
      retry: 0,
    },
  },
});