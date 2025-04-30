import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

interface BlogFilters {
  search: string;
  dateRange: string;
  user: string;
  type: string;
  status: string;
  collection: string;
}
export function useBlogFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters: BlogFilters = useMemo(
    () => ({
      search: searchParams.get("search") || "",
      dateRange: searchParams.get("dateRange") || "",
      user: searchParams.get("user") || "",
      type: searchParams.get("type") || "",
      status: searchParams.get("status") || "",
      collection: searchParams.get("collection") || "",
    }),
    [searchParams],
  );

  const setFilters = useCallback(
    (filters: Partial<BlogFilters>) => {
      const currentParams = new URLSearchParams(searchParams.toString());

      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          currentParams.set(key, value);
        } else {
          currentParams.delete(key);
        }
      });

      const search = currentParams.toString();
      const query = search ? `?${search}` : "";
      const url = `${pathname}${query}`;

      router.replace(url, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  return [filters, setFilters] as const;
}
