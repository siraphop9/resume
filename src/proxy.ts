import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/server/session";

export async function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // Only protect /admin/dashboard paths
    if (pathname.startsWith("/admin/dashboard")) {
        const token = req.cookies.get("admin_token")?.value;
        if (!token) {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }
        try {
            await verifyToken(token);
        } catch {
            return NextResponse.redirect(new URL("/admin/login", req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/dashboard/:path*"],
};
