import { NextResponse, NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // console.log(first)
  return NextResponse.redirect(new URL("/home", request.url));
  // return NextResponse.next();
}

export const config = {
  // matcher: "/:tenant/:spaceType/:space/aaa",
};
