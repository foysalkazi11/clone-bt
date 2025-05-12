import { RoleType } from "@type/graphql";
import { getSession } from "library/amplify";
import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();

  const { pathname, searchParams } = request.nextUrl;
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

  const session = await getSession();
  const loggedIn =
    session?.tokens?.idToken !== undefined &&
    session?.tokens?.accessToken !== undefined;

  if (loggedIn) {
    // Redirecting to tenant dashboard if the user tries to visit non-tenant specific auth pages
    if (GLOBAL_AUTH_PAGES.includes(pathname))
      return NextResponse.redirect(new URL(`/account/dashboard`, request.url));

    const email = session?.tokens?.idToken?.payload?.email as string;

    const token = session?.tokens?.idToken?.toString() || "global";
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
    if (user) {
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
    if (process.env.NODE_ENV === "development") return;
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

// To handle only global auth pages
const GLOBAL_AUTH_PAGES = [
  `/account`,
  `/account/join`,
  `/account/register`,
  `/account/verification`,
  `/integration/auth`,
];

// To handle only global protected pages here we would only have email and token not tenant specific info
const GLOBAL_PROTECTED_PAGES = [
  "/account/dashboard",
  "/account/complete-profile",
  `/integration/notion`,
  `/integration/google-drive`,
  `/embed/blog`,
];

// To handle only tenant specific auth pages
const isAuthPath = (path: string, tenant: string) => {
  const authPaths = [
    `/${tenant}/login`,
    `/${tenant}/login/verification`,
    `/${tenant}/signup`,
    `/${tenant}/signup/verification`,
  ];
  return authPaths.includes(path);
};

// Superset of everything, Its checking if the page is public or not including global pages
function isPublicPath(
  path: string,
  tenant: string,
  space: string = "",
  meetupId: string = "",
  shelfId: string = "",
  mediaId: string = "",
) {
  const publicPaths = [
    `/${tenant}`,
    `/${tenant}/user/invite`,
    `/${tenant}/user/invite/room`,
    `/${tenant}/user/invite/meetup`,
    `/${tenant}/user/invite/meetup/space`,
    `/${tenant}/user/invite/meetup/room`,
    `/${tenant}/user/invite/meetup/guest`,
    `/${tenant}/${space}/meetups/${meetupId}/stream`,
    `/${tenant}/${space}/meetups/${meetupId}/mirror`,
    `/${tenant}/${space}/meetups/${meetupId}/shelves`,
    `/${tenant}/${space}/meetups/${meetupId}/shelves/${shelfId}/media/${mediaId}`,
  ];
  return (
    GLOBAL_AUTH_PAGES.includes(path) ||
    isAuthPath(path, tenant) ||
    publicPaths.includes(path)
  );
}
