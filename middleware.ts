import { RoleType } from "@type/graphql";
import { getSession } from "library/amplify";
import { NextResponse, NextRequest, NextFetchEvent } from "next/server";
import {
  GLOBAL_AUTH_PAGES,
  GLOBAL_PROTECTED_PAGES,
  isAuthPath,
  isPublicPath,
  defaultMenuItems,
} from "utils/access/publicPath";
import { checkUserAccess } from "utils/access/accessCheck";
import { refreshTokensServer, validateTokenServer } from "utils/auth/serverTokenRefresh";

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  const response = NextResponse.next();
  const isEventRoute = /^\/[^/]+\/event\/[^/]+$/.test(pathname);

  const { searchParams } = request.nextUrl;
  response.headers.set("Pathname", pathname);

  // Filtering only document type network request
  const match = pathname.match(/^\/(\w+)(\/|$)/);

  // If the tenant is not found or tenant name is corrupted
  if (!match) return response;
  const pathnameSplit = pathname.split("/");
  const space = searchParams.get("space") || pathnameSplit[2];
  // Extract meetupId from path if it follows after "meetups/"
  const meetupIdMatch = pathname.match(/\/meetups\/([^\/]+)/);
  const shelfId = pathname.match(/\/shelves\/([^\/]+)/)?.[1] || "";
  const mediaId = pathname.match(/\/media\/([^\/]+)/)?.[1] || "";
  const meetupId =
    searchParams.get("meetupId") || (meetupIdMatch ? meetupIdMatch[1] : "");
  const tenant = match[1];
  response.headers.set("Tenant", tenant);
  const tenantRedirect = NextResponse.redirect(
    new URL(`/${tenant}`, request.url),
  );

  const session = await getSession(); // Use cached tokens first
  let loggedIn =
    session?.tokens?.idToken !== undefined &&
    session?.tokens?.accessToken !== undefined;

  // If we have tokens, check if they're valid and attempt refresh if needed
  if (loggedIn) {
    try {
      // Use server-side token validation
      const isTokenValid = await validateTokenServer();
      
      if (!isTokenValid) {
        console.log("🔄 Middleware: Token invalid or expired, attempting refresh...");
        
        const refreshResult = await refreshTokensServer();
        
        if (refreshResult.success) {
          console.log("✅ Middleware: Token refreshed successfully");
          // Get the updated session with new tokens
          const newSession = await getSession(true); // Force refresh to get latest tokens
          if (newSession?.tokens?.idToken && newSession?.tokens?.accessToken && session) {
            // Update the session tokens
            console.log("🔄 Middleware: Updating session with new tokens");
            console.log("🟡 Old ID Token (last 20 chars):", session.tokens?.idToken?.toString().slice(-20) || 'none');
            console.log("🟢 New ID Token (last 20 chars):", newSession.tokens.idToken.toString().slice(-20));
            
            session.tokens = newSession.tokens;
            loggedIn = true;
          } else {
            console.log("❌ Middleware: Token refresh succeeded but no new tokens found");
            loggedIn = false;
          }
        } else {
          console.log("❌ Middleware: Token refresh failed:", refreshResult.error);
          loggedIn = false;
        }
      } else {
        console.log("✅ Middleware: Token is valid");
      }
    } catch (error) {
      console.error("❌ Middleware: Error during token validation/refresh:", error);
      loggedIn = false;
    }
  }

  if (loggedIn) {
    // Redirecting to tenant dashboard if the user tries to visit non-tenant specific auth pages
    if (GLOBAL_AUTH_PAGES.includes(pathname))
      return NextResponse.redirect(new URL(`/account/dashboard`, request.url));

    const email = session?.tokens?.idToken?.payload?.email as string;

    const token = session?.tokens?.idToken?.toString() || "global";
    
    console.log("🔧 Middleware: Setting token header for server-side requests");
    console.log("🟢 Token being set (last 20 chars):", token !== "global" ? token.slice(-20) : "global");
    
    response.headers.set("token", token);

    // For non-tenant specific protected pages like tenant dashboard
    if (GLOBAL_PROTECTED_PAGES.includes(pathname)) {
      response.headers.set("email", email);
      return response;
    }

    const profile = session?.tokens?.idToken?.payload[
      "custom:userInfo"
    ] as string;
    const userProfiles = JSON.parse(profile);
    const user = userProfiles[tenant];

    // We are not allowing users to visit auth related pages if the user is logged in and exist in this tenant
    if (user && isAuthPath(pathname, tenant)) {
      return tenantRedirect;
    }

    // If the user exists in this tenant and is logged in
    if (user?.uId) {
      let skipAccessCheck = false;
      if (meetupId) {
        skipAccessCheck = pathname.includes(`/${meetupId}/stream`);
        console.log({ skipAccessCheck });
      }
      const isProtectedPage = defaultMenuItems?.some((page) =>
        pathname.includes(page?.link),
      );
      console.log({ isProtectedPage });
      if (!skipAccessCheck && isProtectedPage) {
        console.log("🔒 Access check start for:", pathname);
        const { hasAccess, userAccess } = await checkUserAccess({
          token,
          tenant,
          space: space as string,
          pathname,
          meetupId,
          userId: user?.uId || "",
        });
        console.log("🔒 Access check end", { hasAccess, pathname });
        const isIncludePublicPath = isPublicPath(
          pathname,
          tenant,
          space,
          meetupId as string,
          shelfId,
          mediaId,
        );

        //console.log({ hasAccess, isIncludePublicPath, pathname });

        //If user doesn't have access, redirect to login
        if (!hasAccess && !isIncludePublicPath) {
          console.log("❌ Access denied redirect for:", pathname);
          return createAccessDeniedRedirect(request, tenant);
        }
        console.log("✅ Access granted, you are good to go:", pathname);
      }

      response.headers.set("id", user?.uId);
      response.headers.set("role", user?.rl as RoleType);
      response.headers.set("name", user?.dN);
      response.headers.set("email", email);
      response.headers.set("existing", "yes");

      return response;
    } else {
      if (
        isPublicPath(
          pathname,
          tenant,
          space as string,
          meetupId as string,
          shelfId,
          mediaId,
        )
      )
        return response;
      else return tenantRedirect;
    }
  } else {
    // Event routes are public — always pass through, even without auth
    if (isEventRoute) return response;
    if (process.env.NODE_ENV === "development") {
      // In dev, only bypass auth redirect if a session object exists (even if tokens expired).
      // If there is no session at all, still redirect to login so the Apollo client
      // receives a real token rather than the "global" fallback which AppSync rejects.
      if (session) return response;
      return NextResponse.redirect(new URL(`/account/join`, request.url));
    }
    // If the user is accessing non-tenant specific public pages
    if (
      isPublicPath(
        pathname,
        tenant,
        space as string,
        meetupId as string,
        shelfId,
        mediaId,
      )
    )
      return response;
    // If the user is accessing non-tenant specific restricted pages
    else if (GLOBAL_PROTECTED_PAGES.includes(pathname))
      return NextResponse.redirect(new URL(`/account/join`, request.url));
    // If the user is accessing tenant specific restricted pages
    else return tenantRedirect;
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - any sorts of assets normally hosted on public folder
     */
    "/((?!api|_next/static|_next/image|.*\\..*|favicon.ico).*)",
  ],
};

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

// {"id":"5339416f-12da-4849-9ee0-3c9f5bca3fdd","type":"data","payload":{"data":{"onThumbnailUploadConfirmed":{"_id":"68a83c1f0967f7d9c95dbbe4","name":"download","url":"https://development-bigtopa-bucket.s3.amazonaws.com/upload/files/memn9pjm39b71959/download.png","image":"https://development-bigtopa-bucket.s3.amazonaws.com/file_thumbs/memn9pjm39b71959/download.png","downloadUrl":null,"loading":false,"type":"image/png","mediaType":"IMAGE","__typename":"UpdatedMediaDataType"}}}}
