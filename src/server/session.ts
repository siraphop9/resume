import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

/** ตั้ง ADMIN_SECRET ไว้หรือยัง ถ้ายัง แอดมินจะปิดทั้งหมด ห้ามใส่ค่าสำรองในโค้ดเพราะ repo เป็นสาธารณะ */
export const adminEnabled = () => Boolean(process.env.ADMIN_SECRET?.trim());

function secretKey() {
    if (!adminEnabled()) throw new Error("ADMIN_SECRET is not set");
    return new TextEncoder().encode(process.env.ADMIN_SECRET);
}

export async function signToken(payload: Record<string, unknown>) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(secretKey());
}

export async function verifyToken(token: string) {
    const { payload } = await jwtVerify(token, secretKey());
    return payload;
}

/** ผู้เรียกมี session แอดมินที่ยังใช้ได้หรือไม่ */
export async function isAdmin(): Promise<boolean> {
    try {
        const token = (await cookies()).get("admin_token")?.value;
        if (!token) return false;
        await verifyToken(token);
        return true;
    } catch {
        return false;
    }
}
