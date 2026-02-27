import { NextResponse } from "next/server";
import { getProjectsCollection } from "@/lib/mongodb";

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
