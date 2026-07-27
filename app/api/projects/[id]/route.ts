import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { getProjectsCollection } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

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

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    if (!(await isAdmin()))
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { id } = await params;
        const body = await req.json();
        const { title, description, coverImage, gallery, techStack } = body;

        const col = await getProjectsCollection();
        const result = await col.updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    ...(title && { title: title.trim() }),
                    ...(description && { description: description.trim() }),
                    ...(coverImage && { coverImage: coverImage.trim() }),
                    ...(gallery && { gallery: gallery.filter(Boolean) }),
                    ...(techStack && { techStack: techStack.filter(Boolean) }),
                },
            }
        );

        if (result.matchedCount === 0)
            return NextResponse.json({ error: "Project not found" }, { status: 404 });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("❌ PUT /projects/[id] error:", err);
        return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
    }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    if (!(await isAdmin()))
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { id } = await params;
        const col = await getProjectsCollection();
        const result = await col.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0)
            return NextResponse.json({ error: "Project not found" }, { status: 404 });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("❌ DELETE /projects/[id] error:", err);
        return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
    }
}
