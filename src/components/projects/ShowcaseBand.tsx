import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ShowcaseProject } from "@/content/showcase";

/** ส่วนแนะนำโปรเจกต์เด่นหนึ่งตัว */
export default function ShowcaseBand({ project: p }: { project: ShowcaseProject }) {
  const portrait = p.shape === "portrait";
  return (
    <div className={`wrap grid items-center gap-10 py-12 lg:gap-16 lg:py-20 ${portrait ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1fr_1.4fr]"}`}>
      <div data-reveal="" className={portrait ? "lg:order-2" : ""}>
        <p className="font-medium text-soft">{p.kind}</p>
        <h2 className="mt-1 text-4xl sm:text-5xl">{p.title}</h2>
        <p className="mt-4 text-xl font-medium">{p.headline}</p>
        <p className="mt-3 max-w-prose text-soft">{p.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/projects/${p.slug}`} className="btn btn-main">
            ดูรายละเอียด <ArrowRight className="size-4" />
          </Link>
          <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-plain">
            {p.link.label} <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
      {portrait ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {p.shots.slice(0, 2).map((s, i) => (
            <Image key={s.src} data-reveal="" src={s.src} alt={s.alt} width={1000} height={1333} sizes="(min-width:1024px) 300px, 45vw" className={`screen h-auto w-full ${i ? "mt-10" : "mb-10"}`} />
          ))}
        </div>
      ) : (
        <Image data-reveal="" src={p.shots[1].src} alt={p.shots[1].alt} width={1600} height={1000} sizes="(min-width:1024px) 660px, 90vw" className="screen h-auto w-full" />
      )}
    </div>
  );
}
