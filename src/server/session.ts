import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
    process.env.ADMIN_SECRET ?? "fallback_secret_change_this_in_production"
);

export async function signToken(payload: Record<string, unknown>) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(SECRET);
}

export async function verifyToken(token: string) {
    const { payload } = await jwtVerify(token, SECRET);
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
