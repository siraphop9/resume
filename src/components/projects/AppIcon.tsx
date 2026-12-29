import Image from "next/image";
import type { ShowcaseProject } from "@/content/showcase";

/** โลโก้แอปของโปรเจกต์เด่น วางคู่กับชื่อเสมอ จึงไม่ต้องมี alt กำหนดขนาดด้วย className */
export default function AppIcon({ project, className = "size-16" }: { project: Pick<ShowcaseProject, "slug">; className?: string }) {
  return (
    <Image src={`/projects/${project.slug}/logo.webp`} alt="" width={320} height={320} sizes="96px" draggable={false} className={`app-icon shrink-0 rounded-[23%] shadow-soft ${className}`} />
  );
}
