import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  isValidLocale,
  LOCALE_COOKIE_NAME,
  resolveLocaleFromHeader,
} from "@/shared/i18n";

const PUBLIC_FILE_REGEX = /\.[a-zA-Z0-9]+$/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/r" ||
    pathname.startsWith("/r/") ||
    PUBLIC_FILE_REGEX.test(pathname)
  ) {
    return NextResponse.next();
  }

  const firstSegment = pathname
    .split("/")
    .find((segment) => segment.length > 0);

  if (isValidLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE_NAME)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE_NAME, firstSegment, {
        path: "/",
        maxAge: 31_536_000,
        sameSite: "lax",
      });
    }
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  const preferredLocale = isValidLocale(cookieLocale)
    ? cookieLocale
    : (resolveLocaleFromHeader(request.headers.get("accept-language")) ??
      DEFAULT_LOCALE);

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname =
    pathname === "/" ? `/${preferredLocale}` : `/${preferredLocale}${pathname}`;
  redirectUrl.search = search;

  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    String.raw`/((?!_next/static|_next/image|favicon.ico|icon.svg|brand/|r/|.*\..*).*)`,
  ],
};
