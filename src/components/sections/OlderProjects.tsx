import ProjectGrid from "@/components/projects/ProjectGrid";
import { listProjectsOrNull } from "@/server/projects";

/** ผลงานที่เพิ่มผ่านแอดมิน ใส่ใน Suspense เพื่อให้หน้าแรกขึ้นก่อนโดยไม่ต้องรอฐานข้อมูล */
export default async function OlderProjects() {
  const projects = await listProjectsOrNull();
  if (projects === null) return <p className="wrap py-16 text-soft">โหลดผลงานอื่น ๆ ไม่ได้ในตอนนี้ ลองรีเฟรชหน้านี้อีกครั้งครับ</p>;
  return projects.length > 0 && <ProjectGrid projects={projects} />;
}

/** จองที่ไว้ใกล้เคียงขนาดจริง หน้าจะได้ไม่กระตุกตอนข้อมูลมาถึง */
export function OlderProjectsLoading() {
  return (
    <div className="wrap py-12 lg:py-16">
      <p className="font-display text-3xl sm:text-4xl">อัลบั้มงานเก่า</p>
      <div aria-hidden="true" className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
        {["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"].map((span, i) => (
          <div key={i} className={`h-80 rounded-[28px] bg-mist lg:h-96 ${span}`} />
        ))}
      </div>
    </div>
  );
}
