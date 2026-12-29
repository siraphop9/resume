import { getDb } from "@/server/db";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

/** Hash password ด้วย scrypt + salt */
export async function hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
    return `${salt}:${derivedKey.toString("hex")}`;
}

/** ตรวจ password กับ hash */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
    try {
        const [salt, key] = hash.split(":");
        const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
        const keyBuffer = Buffer.from(key, "hex");
        return timingSafeEqual(derivedKey, keyBuffer);
    } catch {
        return false;
    }
}

const COLLECTION = "admin_users";

/** ดึง admin record โดย email เท่านั้น */
export async function getAdminByEmail(email: string) {
    const db = await getDb();
    const cleanEmail = email.toLowerCase().trim();
    return db.collection(COLLECTION).findOne({ email: cleanEmail });
}

/** สร้าง admin ครั้งแรกถ้ายังไม่มีใน DB */
export async function ensureAdminExists(initialPassword?: string, initialEmail?: string) {
    const db = await getDb();
    const col = db.collection(COLLECTION);
    const existing = await col.findOne({ username: "admin" });

    if (!existing && initialPassword) {
        const cleanEmail = (initialEmail || "admin@gmail.com").toLowerCase().trim();
        const hash = await hashPassword(initialPassword);
        await col.insertOne({
            username: "admin",
            email: cleanEmail,
            passwordHash: hash,
            createdAt: new Date(),
        });
        console.log(`✅ [Admin] Initialized admin account (${cleanEmail}) in MongoDB`);
    }
}

/** เปลี่ยน password และ email (ถ้ามีระบุ) */
export async function updateAdminAccount(newPassword?: string, newEmail?: string) {
    const db = await getDb();
    const updates: Record<string, string | Date> = { updatedAt: new Date() };

    if (newPassword) {
        updates.passwordHash = await hashPassword(newPassword);
    }
    if (newEmail) {
        updates.email = newEmail.toLowerCase().trim();
    }

    await db.collection(COLLECTION).updateOne(
        { username: "admin" },
        { $set: updates }
    );
}

/** เปลี่ยน password (legacy wrapper) */
export async function updateAdminPassword(newPassword: string) {
    return updateAdminAccount(newPassword);
}
