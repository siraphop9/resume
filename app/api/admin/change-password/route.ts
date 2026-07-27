import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { updateAdminPassword } from "@/lib/adminAuth";

async function isAdmin(): Promise<boolean> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("admin_token")?.value;
        if (!token) return false;
        await verifyToken(token);
        return true;
    } catch {
        return false;
    }
}

export async function POST(req: Request) {
    if (!(await isAdmin()))
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { newPassword } = await req.json();

        if (!newPassword || newPassword.length < 6) {
            return NextResponse.json(
                { error: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร" },
                { status: 400 }
            );
        }

        await updateAdminPassword(newPassword);
        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("❌ Change password error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
