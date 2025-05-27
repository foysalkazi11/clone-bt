// utils/middleware/helpers.ts
import { NextRequest, NextResponse } from "next/server";
import { RoleType } from "@type/graphql";
import { checkUserAccess } from "utils/access/accessCheck";
import { isPublicPath, defaultMenuItems } from "utils/access/publicPath";
// middleware.ts - Clean core middleware
import { getSession } from "library/amplify";
import {
  GLOBAL_AUTH_PAGES,
  GLOBAL_PROTECTED_PAGES,
  isAuthPath,
} from "utils/access/publicPath";

interface PathInfo {
  tenant: string;
  space: string;
  meetupId: string;
  shelfId: string;
  mediaId: string;
  pathname: string;
}

interface UserInfo {
  uId: string;
  rl: RoleType;
  dN: string;
}

interface SessionInfo {
  email: string;
  token: string;
  userProfiles: Record<string, UserInfo>;
}

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;

  // Set basic headers
  response.headers.set("Pathname", pathname);

  // Extract path information
  const pathInfo = extractPathInfo(request);
  if (!pathInfo) return response;

  const { tenant } = pathInfo;
  response.headers.set("Tenant", tenant);

  try {
    const session = await getSession();
    const isLoggedIn = Boolean(
      session?.tokens?.idToken && session?.tokens?.accessToken,
    );

    if (isLoggedIn) {
      // Handle global auth pages redirect
      if (GLOBAL_AUTH_PAGES.includes(pathname)) {
        return NextResponse.redirect(
          new URL(`/account/dashboard`, request.url),
        );
      }

      const sessionInfo = extractSessionInfo(session);
      if (!sessionInfo) {
        return handleUnauthenticatedUser(request, pathInfo);
      }

      response.headers.set("token", sessionInfo.token);

      // Handle global protected pages
      if (GLOBAL_PROTECTED_PAGES.includes(pathname)) {
        response.headers.set("email", sessionInfo.email);
        return response;
      }

      const user = sessionInfo.userProfiles?.[tenant];

      // Prevent logged-in users from accessing auth pages
      if (user && isAuthPath(pathname, tenant)) {
        return NextResponse.redirect(new URL(`/${tenant}`, request.url));
      }

      // Handle user access control
      if (user?.uId) {
        return await handleUserAccess(
          request,
          response,
          pathInfo,
          sessionInfo,
          user,
        );
      } else {
        return handleNonTenantUser(request, pathInfo);
      }
    } else {
      return handleUnauthenticatedUser(request, pathInfo);
    }
  } catch (error) {
    console.error("Critical middleware error:", error);
    return NextResponse.redirect(new URL(`/${tenant}`, request.url));
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\..*|favicon.ico).*)"],
};

/**
 * Extract path information from the request
 */
export function extractPathInfo(request: NextRequest): PathInfo | null {
  const { pathname, searchParams } = request.nextUrl;
  const match = pathname.match(/^\/(\w+)(\/|$)/);

  if (!match) return null;

  const pathnameSplit = pathname.split("/");
  const space = searchParams.get("space") || pathnameSplit[2] || "";
  const meetupIdMatch = pathname.match(/\/meetups\/([^\/]+)/);
  const shelfId = pathname.match(/\/shelves\/([^\/]+)/)?.[1] || "";
  const mediaId = pathname.match(/\/media\/([^\/]+)/)?.[1] || "";
  const meetupId = searchParams.get("meetupId") || meetupIdMatch?.[1] || "";
  const tenant = match[1];

  return {
    tenant,
    space,
    meetupId,
    shelfId,
    mediaId,
    pathname,
  };
}

/**
 * Extract session information from AWS Amplify session
 */
export function extractSessionInfo(session: any): SessionInfo | null {
  try {
    const email = session?.tokens?.idToken?.payload?.email as string;
    const token = session?.tokens?.idToken?.toString() || "";
    const profile = session?.tokens?.idToken?.payload?.[
      "custom:userInfo"
    ] as string;

    if (!profile) {
      console.warn("No user profile found in token");
      return null;
    }

    const userProfiles = JSON.parse(profile);

    return {
      email,
      token,
      userProfiles,
    };
  } catch (error) {
    console.error("Error extracting session info:", error);
    return null;
  }
}

/**
 * Set user-related headers on the response
 */
export function setUserHeaders(
  response: NextResponse,
  user: UserInfo,
  email: string,
): void {
  response.headers.set("id", user.uId);
  response.headers.set("role", user.rl);
  response.headers.set("name", user.dN || "");
  response.headers.set("email", email);
  response.headers.set("existing", "yes");
}

/**
 * Check if path requires protection based on defaultMenuItems
 */
export function isProtectedPath(pathname: string): boolean {
  return (
    defaultMenuItems?.some((menu) => pathname?.includes(menu?.link)) || false
  );
}

/**
 * Handle access control for authenticated users
 */
export async function handleUserAccess(
  request: NextRequest,
  response: NextResponse,
  pathInfo: PathInfo,
  sessionInfo: SessionInfo,
  user: UserInfo,
): Promise<NextResponse> {
  const { tenant, space, meetupId, shelfId, mediaId, pathname } = pathInfo;
  const { token } = sessionInfo;

  // Set user headers
  setUserHeaders(response, user, sessionInfo.email);

  // Check if the requested path needs access control
  const needsProtection = isProtectedPath(pathname);

  console.log({ needsProtection, pathname });

  if (needsProtection) {
    try {
      const { hasAccess, userAccess } = await checkUserAccess({
        token,
        tenant,
        space,
        pathname,
        meetupId,
        userId: user.uId,
      });

      // console.log({ hasAccess, userAccess, pathname });

      response.headers.set("hasAccess", hasAccess.toString());
      response.headers.set("userAccessChecked", "true");
      // response.headers.set("userAccess", JSON.stringify(userAccess));

      // If user doesn't have access and it's not a public path
      if (
        !hasAccess &&
        !isPublicPath(pathname, tenant, space, meetupId, shelfId, mediaId)
      ) {
        console.log(`Access denied for user ${user.uId} to path: ${pathname}`);
        return createAccessDeniedRedirect(request, tenant);
      }
    } catch (error) {
      console.error("Error checking user access:", error);
      response.headers.set("hasAccess", "false");
      response.headers.set("accessError", "true");

      // On access check error, if it's not public, redirect to safe page
      if (!isPublicPath(pathname, tenant, space, meetupId, shelfId, mediaId)) {
        return NextResponse.redirect(new URL(`/${tenant}`, request.url));
      }
    }
  } else {
    // Path doesn't need access control, allow access
    response.headers.set("hasAccess", "true");
    response.headers.set("publicPath", "true");
  }

  return response;
}

/**
 * Create redirect response for access denied scenarios
 */
export function createAccessDeniedRedirect(
  request: NextRequest,
  tenant: string,
): NextResponse {
  // Get the referer (current page) from headers
  const referer = request.headers.get("referer");

  if (referer && referer !== request.url) {
    // Redirect back to the previous page (referer)
    return NextResponse.redirect(referer);
  } else {
    // If no referer, redirect to tenant home
    return NextResponse.redirect(new URL(`/${tenant}`, request.url));
  }
}

/**
 * Handle non-authenticated user scenarios
 */
export function handleUnauthenticatedUser(
  request: NextRequest,
  pathInfo: PathInfo,
): NextResponse {
  const { pathname, tenant, space, meetupId, shelfId, mediaId } = pathInfo;

  if (process.env.NODE_ENV === "development") {
    return NextResponse.next();
  }

  // If the user is accessing public pages
  if (isPublicPath(pathname, tenant, space, meetupId, shelfId, mediaId)) {
    return NextResponse.next();
  }

  // Redirect to appropriate auth page
  return NextResponse.redirect(new URL(`/${tenant}`, request.url));
}

/**
 * Handle user that doesn't exist in current tenant
 */
export function handleNonTenantUser(
  request: NextRequest,
  pathInfo: PathInfo,
): NextResponse {
  const { pathname, tenant, space, meetupId, shelfId, mediaId } = pathInfo;

  if (isPublicPath(pathname, tenant, space, meetupId, shelfId, mediaId)) {
    return NextResponse.next();
  } else {
    return NextResponse.redirect(new URL(`/${tenant}`, request.url));
  }
}
