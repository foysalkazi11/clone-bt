import {
  ReadonlyURLSearchParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useReducer, useEffect } from "react";
import useDebounce from "hooks/useDebounce";
import { parseISO } from "date-fns";
import { DateRange } from "@atomic/ui/forms/date-range";
import {
  BlogStatusEnum,
  BlogTypeEnum,
  SmartCollectionEnum,
} from "@type/graphql";
import { STATE_DICTIONARY } from "../data/filter";

export interface BlogFilters {
  search: string;
  user: string;
  type: BlogTypeEnum;
  status: BlogStatusEnum[];
  collection: SmartCollectionEnum;
  date: DateRange;
}

export type FilterAction =
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_USER"; payload: string }
  | { type: "SET_TYPE"; payload: BlogTypeEnum }
  | { type: "SET_STATUS"; payload: BlogStatusEnum[] }
  | { type: "SET_COLLECTION"; payload: SmartCollectionEnum }
  | { type: "SET_DATE"; payload: DateRange }
  | { type: "RESET_FILTERS" }
  | { type: "SET_ALL_FILTERS"; payload: BlogFilters };

function filterReducer(state: BlogFilters, action: FilterAction): BlogFilters {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_TYPE":
      return { ...state, type: action.payload };
    case "SET_STATUS":
      return { ...state, status: action.payload };
    case "SET_COLLECTION":
      return { ...state, collection: action.payload };
    case "SET_DATE":
      return { ...state, date: action.payload };
    case "RESET_FILTERS":
      return initialState;
    case "SET_ALL_FILTERS":
      return { ...action.payload };
    default:
      return state;
  }
}

// Default initial state - will be overridden with URL params when available
const initialState: BlogFilters = {
  search: "",
  user: "",
  type: BlogTypeEnum.All,
  status: [],
  collection: SmartCollectionEnum.Recommended,
  date: {
    startDate: null,
    endDate: null,
  },
};

export function useBlogFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialStateFromUrl = getSearchParamState(searchParams);
  const [filters, dispatch] = useReducer(filterReducer, initialStateFromUrl);

  // Update filter state when URL changes
  useEffect(() => {
    dispatch({
      type: "SET_ALL_FILTERS",
      payload: getSearchParamState(searchParams),
    });
  }, [searchParams]);

  // Debounce search to prevent excessive URL updates
  const debouncedSearch = useDebounce(filters.search, 500);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedSearch) params.set("search", debouncedSearch);
    else params.delete("search");

    if (filters.user) params.set("user", filters.user);
    else params.delete("user");

    if (filters.type) params.set("type", filters.type);
    else params.delete("type");

    if (filters.status.length > 0) {
      filters.status.forEach((s) => params.append("status", s));
    } else {
      params.delete("status");
    }

    if (filters.collection) params.set("collection", filters.collection);
    else params.delete("collection");

    if (filters.date && filters.date.startDate && filters.date.endDate) {
      params.set("date.startDate", filters.date.startDate.toISOString());
      params.set("date.endDate", filters.date.endDate.toISOString());
    } else {
      params.delete("date.startDate");
      params.delete("date.endDate");
    }

    router.replace(`?${params.toString()}`, {
      scroll: false,
    });
  }, [debouncedSearch, filters, router]);

  return {
    filters,
    dispatch,
  };
}

function getSearchParamState(
  searchParams: ReadonlyURLSearchParams,
): BlogFilters {
  return {
    search: searchParams.get("search") || initialState.search,
    user: searchParams.get("user") || initialState.user,
    type: (searchParams.get("type") as BlogTypeEnum) || initialState.type,
    status:
      (searchParams.getAll("status") as BlogStatusEnum[]).map(
        (s) => STATE_DICTIONARY[s],
      ) || initialState.status,
    collection:
      (searchParams.get("collection") as SmartCollectionEnum) ||
      initialState.collection,
    date: {
      startDate: searchParams.get("date.startDate")
        ? parseISO(searchParams.get("date.startDate")!)
        : initialState.date.startDate,
      endDate: searchParams.get("date.endDate")
        ? parseISO(searchParams.get("date.endDate")!)
        : initialState.date.endDate,
    },
  };
}
