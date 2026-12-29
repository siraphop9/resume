import type { Metadata } from "next";
import Wave from "@/components/layout/Wave";
import ProjectGrid from "@/components/projects/ProjectGrid";
import HillWalk from "@/components/play/HillWalk";
import Walker from "@/components/play/Walker";
import ShowcaseBand from "@/components/projects/ShowcaseBand";
import { listProjectsOrNull } from "@/server/projects";
import { SHOWCASE } from "@/content/showcase";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "ผลงาน" };

export default async function ProjectsPage() {
  const projects = await listProjectsOrNull();
  return (
    <>
      <div className="bg-linear-to-b from-sky to-mist">
        <div className="wrap pt-12 lg:pt-16">
          <h1 className="text-5xl sm:text-6xl">ผลงาน</h1>
          <p className="mt-3 text-lg text-soft">โปรเจกต์ที่เปิดให้ใช้งานจริง และงานอื่น ๆ ที่เคยทำ</p>
        </div>
        <HillWalk>
            <Walker kind="robot" scale={2} seconds={44} offset={0.1} says="ภูมิใจเสนอ" />
            <Walker kind="chick" scale={2} seconds={58} offset={0.35} says="จิ๊บ" />
        </HillWalk>
      </div>
      {SHOWCASE.map((p, i) => (
        <section key={p.slug} className={`overflow-hidden ${i % 2 ? "bg-blush" : ""}`}>
          <ShowcaseBand project={p} />
          <Wave className={i % 2 ? "text-white" : "text-blush"} />
        </section>
      ))}
      {projects === null ? (
        <p className="wrap py-16 text-soft">โหลดผลงานอื่น ๆ ไม่ได้ในตอนนี้ ลองรีเฟรชหน้านี้อีกครั้งครับ</p>
      ) : (
        projects.length > 0 && <ProjectGrid projects={projects} />
      )}
    </>
  );
}
