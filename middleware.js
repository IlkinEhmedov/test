// middleware.ts
import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

const locales = ["az", "en", "ru"];
const defaultLocale = "az";

export function middleware(request) {
  const pathname = request.nextUrl.pathname;

  // Statik faylları və API-ləri ötür
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  // Əgər ilk segment locale deyilsə → redirect et
  if (!locales.includes(firstSegment)) {
    return NextResponse.redirect(
      new URL(`/${defaultLocale}${pathname}`, request.url),
    );
  }

  // Locale düzgündürsə davam et
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|static|favicon|.*\\.).*)"],
};
