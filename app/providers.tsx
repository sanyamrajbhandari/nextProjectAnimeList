"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WatchlistProvider } from "@/lib/watchlist";

export default function Providers({ children }: { children: React.ReactNode }) {
  // useState makes sure we create ONE QueryClient and keep it between renders.
  // It is the cache that TanStack Query stores every response in.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000, // treat data as fresh for 1 minute (fewer API calls)
            refetchOnWindowFocus: false, // don't refetch every time the tab is clicked
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <WatchlistProvider>{children}</WatchlistProvider>
    </QueryClientProvider>
  );
}
