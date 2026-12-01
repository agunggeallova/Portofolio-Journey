import { NextResponse } from "next/server";

export function proxy(request) {
  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/markdown")) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/markdown";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/id", "/cv", "/work/:path*", "/lab/:path*"],
};
