import {
  AccessControlType,
  GetMyAccessInfoGlobalQuery,
  RoleAccessEnum,
} from "@type/graphql";
import { accessibleMenu } from "utils/ui/accessibleMenu";
import { defaultMenuItems } from "utils/access/publicPath";
import { format } from "date-fns";

// default user access context
export const defaultUserAccess: GetMyAccessInfoGlobalQuery["getMyAccessInfoGlobal"] =
  {
    entityAccess: {
      library: {
        canSendAdminMessage: RoleAccessEnum.Na,
        apps: RoleAccessEnum.Na,
        directMessages: RoleAccessEnum.Na,
        shareScreen: RoleAccessEnum.Na,
        whisper: RoleAccessEnum.Na,
        meetups: {
          call: RoleAccessEnum.Na,
          meet: RoleAccessEnum.Na,
          meetNow: RoleAccessEnum.Na,
          meeting: RoleAccessEnum.Na,
          permalink: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
        },
        participants: RoleAccessEnum.Na,
        rooms: RoleAccessEnum.Na,
        shelves: {
          media: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          shelves: RoleAccessEnum.Na,
        },
        stream: {
          comments: RoleAccessEnum.Na,
          content: RoleAccessEnum.Na,
          mentions: RoleAccessEnum.Na,
          messages: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          savedItems: RoleAccessEnum.Na,
        },
        toolBox: {
          board: RoleAccessEnum.Na,
          notes: RoleAccessEnum.Na,
          posts: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          tasks: RoleAccessEnum.Na,
        },
      },
      settings: {
        access: RoleAccessEnum.Na,
        dashboard: RoleAccessEnum.Na,
        market: RoleAccessEnum.Na,
        monetize: RoleAccessEnum.Na,
        participant: RoleAccessEnum.Na,
        profile: RoleAccessEnum.Na,
        root: RoleAccessEnum.Na,
        blogs: RoleAccessEnum.Na,
        spaces: RoleAccessEnum.Na,
      },
      spaces: {
        mySpace: RoleAccessEnum.Na,
        root: RoleAccessEnum.Na,
        spaceHub: RoleAccessEnum.Na,
        recommendedSpaces: RoleAccessEnum.Na,
      },
    },
    tenantAccess: {
      hubAccess: {
        library: {
          canSendAdminMessage: RoleAccessEnum.Na,
          apps: RoleAccessEnum.Na,
          directMessages: RoleAccessEnum.Na,
          shareScreen: RoleAccessEnum.Na,
          whisper: RoleAccessEnum.Na,
          meetups: {
            call: RoleAccessEnum.Na,
            meet: RoleAccessEnum.Na,
            meetNow: RoleAccessEnum.Na,
            meeting: RoleAccessEnum.Na,
            permalink: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
          },
          participants: RoleAccessEnum.Na,
          rooms: RoleAccessEnum.Na,
          shelves: {
            media: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
            shelves: RoleAccessEnum.Na,
          },
          stream: {
            comments: RoleAccessEnum.Na,
            content: RoleAccessEnum.Na,
            mentions: RoleAccessEnum.Na,
            messages: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
            savedItems: RoleAccessEnum.Na,
          },
          toolBox: {
            board: RoleAccessEnum.Na,
            notes: RoleAccessEnum.Na,
            posts: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
            tasks: RoleAccessEnum.Na,
          },
        },
        settings: {
          access: RoleAccessEnum.Na,
          dashboard: RoleAccessEnum.Na,
          market: RoleAccessEnum.Na,
          monetize: RoleAccessEnum.Na,
          participant: RoleAccessEnum.Na,
          profile: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          blogs: RoleAccessEnum.Na,
          spaces: RoleAccessEnum.Na,
        },
        spaces: {
          mySpace: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          spaceHub: RoleAccessEnum.Na,
          recommendedSpaces: RoleAccessEnum.Na,
        },
      },
      tenantSites: RoleAccessEnum.Na,
    },
  };

const GRAPHQL_URL =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:4000/graphql";

// GraphQL query string
const GET_MY_ACCESS_INFO_GLOBAL = `
  query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {
    getMyAccessInfoGlobal(input: $input) {
      entityAccess {
        library {
          apps
          directMessages
          meetups {
            call
            meet
            meetNow
            meeting
            permalink
            root
          }
          participants
          rooms
            shelves {
          media
          root
          shelves
        }
          shareScreen
          whisper
          stream {
            comments
            content
            mentions
            messages
            root
            savedItems
          }
          toolBox {
            board
            notes
            posts
            root
            tasks
          }
        }
        settings {
          access
          dashboard
          market
          monetize
          participant
          profile
          root
          blogs
          spaces
        }
        spaces {
          mySpace
          root
          spaceHub
        }
      }
      tenantAccess {
        hubAccess {
          library {
            apps
            directMessages
            meetups {
              call
              meet
              meetNow
              meeting
              permalink
              root
            }
            participants
            rooms
              shelves {
          media
          root
          shelves
        }
            shareScreen
            whisper
            stream {
              comments
              content
              mentions
              messages
              root
              savedItems
            }
            toolBox {
              board
              notes
              posts
              root
              tasks
            }
          }
          settings {
            access
            dashboard
            market
            monetize
            participant
            profile
            root
            blogs
            spaces
          }
          spaces {
            mySpace
            root
            spaceHub
          }
        }
        tenantSites
      }
    }
  }
`;

interface AccessCheckParams {
  token: string;
  tenant: string;
  space: string;
  pathname: string;
  meetupId?: string;
  userId: string;
}

interface AccessCheckResult {
  hasAccess: boolean;
  userAccess: AccessControlType;
  error?: string;
}

// Cache for access info to reduce API calls
const accessCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

function getCacheKey(params: AccessCheckParams): string {
  return `${params.userId}-${params.tenant}-${params.space}-${params.meetupId || ""}`;
}

function getCachedAccess(key: string): any | null {
  const cached = accessCache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  accessCache.delete(key);
  return null;
}

function setCachedAccess(key: string, data: any): void {
  accessCache.set(key, { data, timestamp: Date.now() });
}

export async function checkUserAccess({
  token = "",
  tenant = "",
  space = "",
  pathname = "",
  meetupId = "",
  userId = "",
}: AccessCheckParams): Promise<AccessCheckResult> {
  // Early validation
  if (!userId || !tenant) {
    return {
      hasAccess: false,
      userAccess: defaultUserAccess,
      error: "Missing required parameters",
    };
  }

  if (!GRAPHQL_URL) {
    console.error("GraphQL URL is not configured");
    return {
      hasAccess: false,
      userAccess: defaultUserAccess,
      error: "GraphQL URL not configured",
    };
  }

  // Check cache first
  const cacheKey = getCacheKey({
    token,
    tenant,
    space,
    pathname,
    meetupId,
    userId,
  });
  const cachedData = getCachedAccess(cacheKey);
  if (cachedData) {
    const isHome = space === "home";
    const hasAccess = accessibleMenu(defaultMenuItems, cachedData, isHome).some(
      (item) => pathname.includes(item.link),
    );
    return { hasAccess, userAccess: cachedData };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
  const input = {
    tenantId: tenant,
    spaceId: space || "home",
    roomId: pathname.includes("/rooms/")
      ? pathname.split("/rooms/")[1]?.split("/")[0] || ""
      : "",
    meetId: meetupId !== "mirror" ? meetupId : "",
    userId: userId,
  };
  // console.log({ input });
  try {
    const fetchOptions: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: token || "global",
        tenant_id: tenant,
        "x-local-time": format(new Date(), "yyyy-MM-dd"),
      },
      body: JSON.stringify({
        query: GET_MY_ACCESS_INFO_GLOBAL,
        variables: {
          input,
        },
      }),
      signal: controller.signal,
      // Remove middleware-incompatible options
      // credentials: "include", // Not supported in middleware
      // mode: "cors", // Not needed in server-side
      cache: "no-store", // Better for server-side
    };

    const response = await fetch(GRAPHQL_URL, fetchOptions);
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown error");
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();

    if (result.errors) {
      console.error("GraphQL errors:", result.errors);
      throw new Error(
        `GraphQL errors: ${result.errors.map((e: any) => e.message).join(", ")}`,
      );
    }

    const userAccess = result.data?.getMyAccessInfoGlobal || defaultUserAccess;
    const isHome = space === "home";

    // Cache the successful result
    setCachedAccess(cacheKey, userAccess);

    // Check if user has access to the current path
    const hasAccess = accessibleMenu(defaultMenuItems, userAccess, isHome).some(
      (item) => pathname.includes(item.link),
    );

    return {
      hasAccess,
      userAccess,
    };
  } catch (error: unknown) {
    clearTimeout(timeoutId);

    if (error instanceof Error) {
      if (error.name === "AbortError") {
        console.error("Access check timeout for user:", userId);
        return {
          hasAccess: false,
          userAccess: defaultUserAccess,
          error: "Request timeout",
        };
      }
      console.error("Error checking user access:", error.message);
    } else {
      console.error("Unknown error checking user access:", error);
    }

    // Return restrictive access on any error
    return {
      hasAccess: false,
      userAccess: defaultUserAccess,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

// Helper function to clear cache for a specific user
export function clearUserAccessCache(userId: string): void {
  for (const [key] of accessCache) {
    if (key.startsWith(userId)) {
      accessCache.delete(key);
    }
  }
}

// Helper function to clear all cache
export function clearAllAccessCache(): void {
  accessCache.clear();
}
