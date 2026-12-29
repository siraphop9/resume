import { NextResponse } from "next/server";
import { isAdmin } from "@/server/session";
import { updateAdminPassword } from "@/server/admin";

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
