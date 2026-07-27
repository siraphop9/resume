import { getDb } from "./mongodb";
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

/** ดึง admin record โดย email หรือ username */
export async function getAdminByEmail(email: string) {
    const db = await getDb();
    const cleanEmail = email.toLowerCase().trim();
    // ค้นหาจาก email หรือ username = "admin"
    return db.collection(COLLECTION).findOne({
        $or: [{ email: cleanEmail }, { username: "admin" }]
    });
}

/** สร้าง admin ครั้งแรก (ถ้ายังไม่มี) หรืออัปเดต email ถ้ายังไม่มี */
export async function ensureAdminExists(initialPassword: string, initialEmail: string = "admin@gmail.com") {
    const db = await getDb();
    const col = db.collection(COLLECTION);
    const existing = await col.findOne({ username: "admin" });
    const cleanEmail = initialEmail.toLowerCase().trim();

    if (!existing) {
        // สร้างใหม่
        const hash = await hashPassword(initialPassword);
        await col.insertOne({
            username: "admin",
            email: cleanEmail,
            passwordHash: hash,
            createdAt: new Date(),
        });
        console.log(`✅ [Admin] Created admin account (${cleanEmail}) in MongoDB`);
    } else if (!existing.email) {
        // migrate: เพิ่ม email ให้ account เดิม
        await col.updateOne(
            { username: "admin" },
            { $set: { email: cleanEmail } }
        );
        console.log(`✅ [Admin] Updated admin email (${cleanEmail}) in MongoDB`);
    }
}

/** เปลี่ยน password */
export async function updateAdminPassword(newPassword: string) {
    const db = await getDb();
    const hash = await hashPassword(newPassword);
    await db.collection(COLLECTION).updateOne(
        { username: "admin" },
        { $set: { passwordHash: hash, updatedAt: new Date() } }
    );
}
