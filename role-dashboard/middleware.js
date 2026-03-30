import { NextResponse } from "next/server";
import { verifyToken } from "./lib/auth";


export function middleware(req) {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    return NextResponse.json({ error: "No token provided" }, { status: 401 });
  }

  const token = authHeader.split(" ")[1];
  const user = verifyToken(token);

  if (!user) {
    return NextResponse.json({ error: "Invalid token" }, { status: 403 });
  }
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("user-id", user.id);
  requestHeaders.set("user-role", user.role);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

/**
 * Apply middleware only to API routes
 */
export const config = {
  matcher: ["/api/:path*"],
};