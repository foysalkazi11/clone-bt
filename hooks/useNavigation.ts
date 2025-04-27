import { useParams, useRouter, useSearchParams } from "next/navigation";
import routes from "routes";

// Simple type for URL query parameters (e.g., { filter: 'active', sort: 'desc' })
type QueryParams = Record<string, string>;

// Parameters required for navigation
interface NavigationParams {
  tenant?: string;
  spaceType?: string;
  space?: string;
  room?: string;
  page?: string;
  extension?: string[];
  queryParams?: QueryParams;
  keepContext?: boolean;
  keepConversationContext?: boolean;
  keepExistingSearchParams?: boolean;
}

// Internal state for URL construction
interface NavigationContext {
  isDM: boolean;
  isRoom: boolean;
  isMeet: boolean;
  tenant: string;
  space: string;
  room?: string;
  meetup?: string;
  page: string;
  extension: string;
  searchParamsString: string;
}

const useNavigation = () => {
  const params = useParams<Params>();
  const router = useRouter();
  const meetup = params?.meetup;
  const searchParams = useSearchParams();

  // Convert query params object to URL string
  const buildSearchParamsString = (
    queryParams?: QueryParams,
    keepExisting?: boolean,
  ): string => {
    const existingParams = Object.fromEntries(searchParams.entries());
    const combinedParams = keepExisting
      ? { ...existingParams, ...queryParams }
      : queryParams;

    if (!combinedParams || Object.keys(combinedParams).length === 0) return "";

    const searchParamsString = Object.entries(combinedParams)
      .map(([key, value]) => `${key}=${value}`)
      .join("&");

    return `?${searchParamsString}`;
  };

  // Prepare navigation context from params and current state
  const getNavigationContext = (
    url: NavigationParams,
    inRoom: boolean,
    inMeet: boolean,
  ): NavigationContext => {
    const keepContext = url.keepContext ?? false;
    const keepConversationContext = url.keepConversationContext ?? false;
    const keepExistingSearchParams = url.keepExistingSearchParams ?? false;
    return {
      isDM: keepConversationContext && Boolean(params.chat),
      isRoom: keepContext ? params.room !== "room" : inRoom,
      isMeet: keepContext ? (meetup ? meetup !== "meetup" : false) : inMeet,
      tenant: url.tenant ?? params.tenant,
      space: url.space ?? (params.space || "home"),
      room: url.room ?? params.room,
      meetup,
      page: url.page ?? routes.library.participants,
      extension: url.extension?.join("/") ?? "",
      searchParamsString: buildSearchParamsString(
        url.queryParams,
        keepExistingSearchParams,
      ), // Pass keepExistingSearchParams
    };
  };

  // Build the final URL path from context
  const buildPath = (context: NavigationContext): string => {
    const { tenant, space, page, extension, searchParamsString } = context;
    const segments = [tenant, space];

    // Add room and meeting segments if needed
    if (context.isRoom && context.room) {
      segments.push("rooms", context.room);
      if (context.isMeet && context.meetup) {
        segments.push("meetups", context.meetup);
      }
    } else if (context.isMeet && context.meetup) {
      segments.push("meetups", context.meetup);
    }

    // Add direct message segment if needed
    if (context.isDM) {
      segments.push(`messages/${params.chat}/conversation`);
    }

    // Add page and extension segments
    segments.push(page, extension);

    return `/${segments.filter(Boolean).join("/")}${searchParamsString}`;
  };

  return {
    ...router,
    // Navigate to tenant-level pages
    toTenant: (page?: string) => `/${params.tenant}/${page ?? ""}`,

    // Navigate to space-level pages with optional room and meeting context
    toSpace: (url: NavigationParams, inRoom = false, inMeet = false) => {
      const context = getNavigationContext(url, inRoom, inMeet);
      const path = buildPath(context);
      return path;
    },

    // Navigate to dm panel
    toConversation: (url: NavigationParams, inRoom = false, inMeet = false) => {
      const properties = {};
      const context = getNavigationContext(url, inRoom, inMeet);
      return buildPath(context);
    },
  };
};

export default useNavigation;
