import { RoleType } from "@type/graphql";
import { getSession } from "library/amplify";
import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const rootRedirect = NextResponse.redirect(new URL("https://bigtopa.com/"));

  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/(\w+)(\/|$)/);

  // If the tenant is not found or tenant name is corrupted
  if (!match) return rootRedirect;

  const tenant = match[1];
  response.headers.set("Tenant", tenant);
  const tenantRedirect = NextResponse.redirect(new URL(`/${tenant}`, request.url));

  const session = await getSession();
  const loggedIn = session?.tokens?.idToken !== undefined && session?.tokens?.accessToken !== undefined;

  if (loggedIn) {
    const payload: any = session?.tokens?.idToken?.payload!;
    const userProfiles = JSON.parse(payload?.["custom:userInfo"]);
    const user = userProfiles[tenant];

    const token = session?.tokens?.idToken?.toString() || "global";

    response.headers.set("token", token);

    if (isPublicPath(pathname, tenant) && pathname !== `/${tenant}`) {
      return tenantRedirect;
    }

    // If the user exists in this tenant and is logged in
    if (user) {
      response.headers.set("id", user.uId);
      response.headers.set("role", user.rl as RoleType);
      response.headers.set("name", user.dn);
      response.headers.set("email", payload?.email);
      response.headers.set("existing", "yes");

      return response;
    }
    // If the user doesn't exists in this tenant but logged in
    else return tenantRedirect;
  } else {
    // If the user is not accessing tenant specific public pages
    if (GLOBAL_TENANTS.includes(tenant)) return rootRedirect;
    // If the user is accessing tenant specific public pages
    else if (isPublicPath(pathname, tenant)) return response;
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

const GLOBAL_TENANTS = ["account"];
const AUTH_PAGES = [];
function isPublicPath(path: string, tenant: string) {
  const publicPaths = [
    `/${tenant}`,
    `/${tenant}/login`,
    `/${tenant}/login/verification`,
    `/${tenant}/signup`,
    `/${tenant}/signup/verification`,
  ];
  return publicPaths.includes(path);
}
