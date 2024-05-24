import { fetchAuthSession } from "aws-amplify/auth/server";
import { runWithAmplifyServerContext } from "library/amplify";
import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const authenticated = await runWithAmplifyServerContext({
    nextServerContext: { request, response },
    operation: async (contextSpec) => {
      try {
        const session = await fetchAuthSession(contextSpec);
        return session.tokens?.accessToken !== undefined && session.tokens?.idToken !== undefined;
      } catch (error) {
        console.log(error);
        return false;
      }
    },
  });

  if (authenticated) {
    return response;
  }

  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/(\w+)(\/|$)/);

  // If the tenant is not found or tenant name is corrupted
  if (!match) return NextResponse.redirect(new URL("https://bigtopa.com/"));

  const tenant = match[1];

  // If the page is public then no re-direction is required
  if (isPublicPath(pathname, tenant)) {
    return response;
  } else {
    return NextResponse.redirect(new URL(`/${tenant}`, request.url));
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
