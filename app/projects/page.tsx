import ProjectsClient from "@/components/ProjectsClient";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  try {
    // ดึงจาก API route — รองรับ admin panel ในอนาคต
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/projects`, { cache: "no-store" });

    if (!res.ok) throw new Error(`API error: ${res.status}`);

    const projects = await res.json();
    console.log(`📦 Loaded ${projects.length} projects via API`);
    return <ProjectsClient projects={projects} />;
  } catch (err) {
    console.error("❌ Projects page error:", err);
    return (
      <div className="max-w-5xl mx-auto px-6 py-24">
        <p style={{ color: "rgba(255,80,80,0.9)" }}>
          ❌ ไม่สามารถโหลดข้อมูลได้ — {String(err)}
        </p>
      </div>
    );
  }
}