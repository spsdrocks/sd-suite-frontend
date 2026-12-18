import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "";
    const { pathname } = req.nextUrl;

    const isAuthHost = host.startsWith("auth.");

    if (isAuthHost) {
    // Already under /auth (e.g. someone typed auth.domain.com/auth/login): send to clean URL
        if (pathname === "/auth" || pathname.startsWith("/auth/")) {
            const url = req.nextUrl.clone();
            url.pathname = pathname.replace(/^\/auth/, "") || "/";
            return NextResponse.redirect(url);
        }
        // auth.domain.com/login -> internally /auth/login
        const url = req.nextUrl.clone();
        url.pathname = `/auth${pathname}`;
        return NextResponse.rewrite(url);
    }

    // suite.domain.com: block direct access to /auth paths
    if (pathname === "/auth" || pathname.startsWith("/auth/")) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    return NextResponse.next();
}

export const config = {
    // Skip Next internals and static files
    matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};