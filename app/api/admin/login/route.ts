import { NextResponse } from "next/server";
import { signToken } from "@/lib/jwt";
import { ensureAdminExists, getAdminByEmail, verifyPassword } from "@/lib/adminAuth";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: "กรุณากรอกอีเมลและรหัสผ่าน" }, { status: 400 });
        }

        // Seed admin ครั้งแรกจาก env ถ้ายังไม่มีใน DB
        const initialPassword = process.env.ADMIN_PASSWORD ?? "admin1234";
        const initialEmail = process.env.ADMIN_EMAIL ?? "admin@gmail.com";
        await ensureAdminExists(initialPassword, initialEmail);

        // ดึง admin จาก MongoDB โดย email
        const admin = await getAdminByEmail(email);
        if (!admin) {
            return NextResponse.json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }

        // ตรวจสอบ password กับ hash
        const valid = await verifyPassword(password, admin.passwordHash);
        if (!valid) {
            return NextResponse.json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }

        const token = await signToken({ role: "admin", email: admin.email });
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
