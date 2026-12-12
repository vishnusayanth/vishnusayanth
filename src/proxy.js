import { NextResponse } from "next/server";

export function proxy(request) {
  if (request.headers.has("next-action")) {
    return new NextResponse("Server Actions are not enabled.", { status: 400 });
  }

  if (
    request.method === "POST" &&
    !request.nextUrl.pathname.startsWith("/api/")
  ) {
    return new NextResponse("Method Not Allowed", { status: 405 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png).*)",
  ],
};

