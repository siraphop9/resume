import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import cloudinary from "@/lib/cloudinary";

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
        const formData = await req.formData();
        const file = formData.get("file") as File | null;

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        // ตรวจสอบประเภทไฟล์
        const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"];
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json({ error: "ประเภทไฟล์ไม่รองรับ (รองรับ: jpg, png, webp, gif)" }, { status: 400 });
        }

        // ขนาดสูงสุด 5MB
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json({ error: "ไฟล์ต้องไม่เกิน 5MB" }, { status: 400 });
        }

        // แปลง File → Buffer → base64
        const arrayBuffer = await file.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString("base64");
        const dataUri = `data:${file.type};base64,${base64}`;

        // Upload ไป Cloudinary
        const result = await cloudinary.uploader.upload(dataUri, {
            folder: "portfolio/projects",
            resource_type: "image",
            transformation: [
                { width: 1920, height: 1080, crop: "limit" }, // จำกัดขนาดสูงสุด
                { quality: "auto:good" },
                { fetch_format: "auto" },
            ],
        });

        return NextResponse.json({ url: result.secure_url });
    } catch (err) {
        console.error("❌ Upload error:", err);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}
