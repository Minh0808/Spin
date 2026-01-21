import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const middleware = (request: NextRequest) => {
  const token = request.cookies.get("token")?.value;

  if (!token && request.nextUrl.pathname !== "/login") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export default middleware;
