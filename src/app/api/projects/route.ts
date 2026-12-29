import { NextResponse } from "next/server";
import { createProject, listProjects } from "@/server/projects";
import { isAdmin } from "@/server/session";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await listProjects());
  } catch (err) {
    console.error("❌ API /projects error:", err);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    if (!body.title || !body.description || !body.coverImage) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    return NextResponse.json({ ok: true, id: await createProject(body) }, { status: 201 });
  } catch (err) {
    console.error("❌ POST /projects error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
