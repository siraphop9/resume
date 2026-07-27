import { NextResponse } from "next/server";
import { signToken } from "@/lib/jwt";
import { ensureAdminExists, getAdmin, verifyPassword } from "@/lib/adminAuth";

export async function POST(req: Request) {
    try {
        const { password } = await req.json();
        if (!password) {
            return NextResponse.json({ error: "กรุณากรอกรหัสผ่าน" }, { status: 400 });
        }

        // Seed admin ครั้งแรกจาก env ถ้ายังไม่มีใน DB
        const initialPassword = process.env.ADMIN_PASSWORD;
        if (initialPassword) {
            await ensureAdminExists(initialPassword);
        }

        // ดึง admin จาก MongoDB
        const admin = await getAdmin();
        if (!admin) {
            return NextResponse.json({ error: "ไม่พบบัญชีผู้ดูแลระบบ" }, { status: 500 });
        }

        // ตรวจสอบ password กับ hash
        const valid = await verifyPassword(password, admin.passwordHash);
        if (!valid) {
            return NextResponse.json({ error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }

        const token = await signToken({ role: "admin" });
        const res = NextResponse.json({ ok: true });
        res.cookies.set("admin_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7, // 7 days
            path: "/",
        });
        return res;
    } catch (err) {
        console.error("❌ Login error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
