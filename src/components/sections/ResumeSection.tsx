import Link from "next/link";
import { GraduationCap, Printer } from "lucide-react";
import AppIcon from "@/components/projects/AppIcon";
import { SKILL_GROUPS } from "@/config/site";
import { SHOWCASE } from "@/content/showcase";

const TILTS = [-2, 1.5, -1, 2, -1.5, 1];
const PILLS = ["bg-white", "bg-[#ffd9cc]", "bg-[#b9dcf6]"];

/** เรซูเม่ในหน้าแรก ฉบับสำหรับพิมพ์อยู่ที่ /resume */
export default function ResumeSection() {
  return (
    <section id="resume" tabIndex={-1} className="scroll-mt-16 overflow-x-clip outline-none">
      <div className="wrap py-8 sm:py-14 lg:py-20">
        <div data-reveal="" className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-5xl">เรซูเม่</h2>
          <Link href="/resume" className="btn btn-plain"><Printer className="size-4" /> ฉบับพิมพ์ / PDF</Link>
        </div>

        <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-[1fr_1.6fr]">
          <div data-reveal="" className="rounded-3xl bg-blush p-5 sm:rounded-[28px] sm:p-8">
            <h3 className="text-lg text-soft sm:text-xl">การศึกษา</h3>
            <GraduationCap className="mt-3 size-9 text-coral sm:mt-5 sm:size-12" strokeWidth={1.6} aria-hidden="true" />
            <p className="mt-2 font-display text-xl sm:mt-3 sm:text-2xl">Khon Kaen University</p>
            <p className="mt-1 text-soft">College of Computing, Information Technology</p>
            <p className="mt-3 font-medium">กำลังศึกษา</p>
          </div>
          <div data-reveal="" className="rounded-3xl bg-white p-5 sm:rounded-[28px] sm:p-8">
            <h3 className="text-lg text-soft sm:text-xl">ผลงาน</h3>
            <ul className="mt-3 grid gap-2">
              {SHOWCASE.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="group -mx-3 flex items-center gap-4 rounded-3xl p-3 transition-colors hover:bg-mist sm:gap-5">
                    <AppIcon project={p} className="size-12 sm:size-20" />
                    <span className="min-w-0">
                      <span className="block font-display text-xl sm:text-2xl">{p.title}</span>
                      <span className="block font-medium">{p.headline}</span>
                      <span className="block text-sm text-soft">{p.techStack.join(", ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 data-reveal="" className="mt-8 text-xl sm:mt-12 sm:text-3xl">ทักษะ</h3>
        <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-3">
          {SKILL_GROUPS.flatMap((g) => g.items).map((skill, i) => (
            <li
              key={skill}
              data-reveal=""
              style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
              className={`reveal-pop rounded-full px-3.5 py-1 font-display text-base transition-[rotate,scale] duration-200 hover:scale-105 hover:rotate-0! sm:px-6 sm:py-2.5 sm:text-xl ${PILLS[(i * 2 + Math.floor(i / 3)) % PILLS.length]}`}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
