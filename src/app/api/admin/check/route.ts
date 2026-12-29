import { NextResponse } from "next/server";
import { isAdmin } from "@/server/session";

export async function GET() {
  return NextResponse.json({ ok: await isAdmin() });
}
