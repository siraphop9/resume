import type { Metadata } from "next";
import Link from "next/link";
import Wave from "@/components/layout/Wave";
import PrintButton from "@/components/PrintButton";
import { SHOWCASE } from "@/content/showcase";
import { SKILL_GROUPS } from "@/config/site";

export const metadata: Metadata = { title: "เรซูเม่" };

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 first:border-0 md:grid-cols-[1fr_2.4fr]">
      <h2 className="text-2xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <>
      <div className="bg-linear-to-b from-sky to-mist">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 py-12 lg:py-16">
          <div>
            <h1 className="text-4xl sm:text-5xl">Siraphop</h1>
            <p className="mt-3 text-lg text-soft">Web Developer, นักศึกษา IT มหาวิทยาลัยขอนแก่น</p>
          </div>
          <PrintButton />
        </div>
        <Wave className="no-print text-white" />
      </div>
      <div className="wrap py-6">
        <Row title="การศึกษา">
          <h3 className="text-xl">Khon Kaen University</h3>
          <p className="text-soft">College of Computing, Information Technology</p>
          <p className="mt-1">กำลังศึกษา</p>
        </Row>
        <Row title="ผลงาน">
          <ul className="grid gap-8">
            {SHOWCASE.map((p) => (
              <li key={p.slug}>
                <h3 className="text-xl"><Link href={`/projects/${p.slug}`} className="underline decoration-coral decoration-2 underline-offset-4">{p.title}</Link></h3>
                <p className="mt-1">{p.headline}</p>
                <p className="mt-1 text-soft">{p.techStack.join(", ")}</p>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="ทักษะ">
          <dl className="grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title}>
                <dt className="font-semibold">{g.title}</dt>
                <dd className="text-soft">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Row>
      </div>
    </>
  );
}
