import { QueryClient } from "@tanstack/react-query";

// One QueryClient for the whole app. The zustand stores use it directly
// (via fetchQuery/setQueryData) so every store's data is still backed by
// TanStack Query's caching, retry, and refetch behavior, even though
// components keep reading plain zustand state instead of calling
// useQuery themselves.
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
