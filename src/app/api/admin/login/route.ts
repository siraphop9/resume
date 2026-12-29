import { NextResponse } from "next/server";
import { adminEnabled, signToken } from "@/server/session";
import { ensureAdminExists, getAdminByEmail, verifyPassword } from "@/server/admin";

export async function POST(req: Request) {
    if (!adminEnabled()) {
        return NextResponse.json({ error: "แอดมินปิดอยู่ ต้องตั้งค่า ADMIN_SECRET บนเซิร์ฟเวอร์ก่อน" }, { status: 503 });
    }

    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ error: "กรุณากรอกอีเมลและรหัสผ่าน" }, { status: 400 });
        }

        // Seed admin ครั้งแรกถ้ากำหนดไว้ใน env และ DB ยังว่างอยู่
        if (process.env.ADMIN_PASSWORD) {
            await ensureAdminExists(process.env.ADMIN_PASSWORD, process.env.ADMIN_EMAIL);
        }

        // ดึง admin จาก MongoDB
        const admin = await getAdminByEmail(email);
        if (!admin) {
            return NextResponse.json({ error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" }, { status: 401 });
        }

        // ตรวจสอบ password กับ hash ใน MongoDB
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
