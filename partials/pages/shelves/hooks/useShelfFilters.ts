import {
  ReadonlyURLSearchParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useReducer, useEffect } from "react";
import useDebounce from "hooks/useDebounce";
import { parseISO } from "date-fns";
import { DateRange } from "@atomic/ui/forms/date-range";
import { MediaTypeEnum, SmartCollectionEnum } from "@type/graphql";

export interface ShelfFilters {
  search: string;
  user: string;
  type: MediaTypeEnum | undefined;
  fileType: string;
  shelves: string;
  tags: string[];
  collection: SmartCollectionEnum | undefined;
  date: DateRange;
}

export type FilterAction =
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_USER"; payload: string }
  | { type: "SET_TYPE"; payload: MediaTypeEnum }
  | { type: "SET_FILETYPE"; payload: string }
  | { type: "SET_SHELVES"; payload: string }
  | { type: "REMOVE_SHELVES"; payload: string }
  | { type: "SET_TAGS"; payload: string[] }
  | { type: "SET_COLLECTION"; payload: SmartCollectionEnum }
  | { type: "SET_DATE"; payload: DateRange }
  | { type: "RESET_FILTERS" }
  | { type: "SET_ALL_FILTERS"; payload: ShelfFilters };

function filterReducer(
  state: ShelfFilters,
  action: FilterAction,
): ShelfFilters {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_TYPE":
      return { ...state, type: action.payload };
    case "SET_FILETYPE":
      return { ...state, fileType: action.payload };
    case "SET_SHELVES":
      return { ...state, shelves: action.payload };
    case "REMOVE_SHELVES":
      return { ...state, shelves: "" };
    case "SET_TAGS":
      return { ...state, tags: action.payload };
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

const initialState: ShelfFilters = {
  search: "",
  user: "",
  type: undefined,
  fileType: "",
  tags: [],
  collection: undefined,
  shelves: "",
  date: {
    startDate: null,
    endDate: null,
  },
};

export function useShelfFilters() {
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

    if (filters.fileType) params.set("fileType", filters.fileType);
    else params.delete("fileType");

    if (filters.shelves) params.set("shelves", filters.shelves);
    else params.delete("shelves");

    if (filters.tags.length > 0) {
      filters.tags.forEach((s) => params.append("tags", s));
    } else {
      params.delete("tags");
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
): ShelfFilters {
  return {
    search: searchParams.get("search") || initialState.search,
    user: searchParams.get("user") || initialState.user,
    type: (searchParams.get("type") as MediaTypeEnum) || initialState.type,
    fileType: searchParams.get("fileType") || initialState.fileType,
    shelves: searchParams.get("shelves") || initialState.shelves,
    tags: searchParams.getAll("tags") || initialState.tags,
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
