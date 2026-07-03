import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // First-time visitors (no saved preference) always land on the default
  // locale (Portuguese) instead of being redirected based on browser
  // language. Once a visitor has explicitly picked a language, the
  // NEXT_LOCALE cookie takes over and is respected on every later visit.
  if (!request.cookies.has("NEXT_LOCALE")) {
    const headers = new Headers(request.headers);
    headers.delete("accept-language");
    request = new NextRequest(request, { headers });
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
