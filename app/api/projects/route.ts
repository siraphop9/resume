import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { getProjectsCollection } from "@/lib/mongodb";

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

export async function GET() {
    try {
        const col = await getProjectsCollection();
        const projects = await col.find({}).sort({ id: 1 }).toArray();
        return NextResponse.json(JSON.parse(JSON.stringify(projects)));
    } catch (err) {
        console.error("❌ API /projects error:", err);
        return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    if (!(await isAdmin()))
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const body = await req.json();
        const { title, description, coverImage, gallery, techStack } = body;

        if (!title || !description || !coverImage) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const col = await getProjectsCollection();

        // Auto-increment id
        const last = await col.findOne({}, { sort: { id: -1 } });
        const newId = (last?.id ?? 0) + 1;
        const newIndex = String(newId).padStart(2, "0");

        await col.insertOne({
            id: newId,
            index: newIndex,
            title: title.trim(),
            description: description.trim(),
            coverImage: coverImage.trim(),
            gallery: Array.isArray(gallery) ? gallery.filter(Boolean) : [coverImage.trim()],
            techStack: Array.isArray(techStack) ? techStack.filter(Boolean) : [],
        });

        return NextResponse.json({ ok: true, id: newId }, { status: 201 });
    } catch (err) {
        console.error("❌ POST /projects error:", err);
        return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
    }
}
