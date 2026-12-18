import { NextRequest, NextResponse } from "next/server";

/**
 * Proxy requests. Used to manage multi-subdomain design
 * One subdomain for auth
 * Another for the main app
 * 
 * @param req (NextRequest)
 * @returns Next response
 */
export function proxy(req: NextRequest) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
    const { pathname } = req.nextUrl;

    const isAuthHost = host.startsWith("auth.");

    if (isAuthHost) {
        if (pathname === "/auth" || pathname.startsWith("/auth/")) {
            const url = req.nextUrl.clone();
            url.pathname = pathname.replace(/^\/auth/, "") || "/";
            return NextResponse.redirect(url);
        }

        const url = req.nextUrl.clone();
        url.pathname = `/auth${pathname}`;

        return NextResponse.rewrite(url);
    }

    if (pathname === "/auth" || pathname.startsWith("/auth/")) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};