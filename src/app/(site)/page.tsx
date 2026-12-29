import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Wave from "@/components/layout/Wave";
import DonateDemo from "@/components/play/DonateDemo";
import HeroDesk from "@/components/play/HeroDesk";
import NotebookDemo from "@/components/play/NotebookDemo";
import PixelSprite, { type PixelKind } from "@/components/play/PixelSprite";
import { SKILL_GROUPS, SOCIALS } from "@/config/site";
import { SHOWCASE, type ShowcaseProject } from "@/content/showcase";

const [linkdonate, happyWrite] = SHOWCASE;

const TILTS = [-2, 1.5, -1, 2, -1.5, 1];
const PILLS = ["bg-white", "bg-[#ffd9cc]", "bg-[#b9dcf6]"];
const GREETERS: PixelKind[] = ["dog", "bunny", "frog", "ninja"];

function Intro({ project: p }: { project: ShowcaseProject }) {
  return (
    <div data-reveal="">
      <h2 className="text-4xl sm:text-5xl">{p.title}</h2>
      <p className="mt-3 text-xl font-medium">{p.headline}</p>
      <p className="mt-3 max-w-prose text-soft">{p.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/projects/${p.slug}`} className="btn btn-main">ดูรายละเอียด <ArrowRight className="size-4" /></Link>
        <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-plain">{p.link.label} <ArrowUpRight className="size-4" /></a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeroDesk />

      <section>
        <div className="wrap grid gap-10 py-14 lg:py-20">
          <Intro project={linkdonate} />
          <div data-reveal=""><DonateDemo /></div>
        </div>
        <Wave className="text-blush" />
      </section>

      <section className="bg-blush">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-16">
          <Intro project={happyWrite} />
          <div data-reveal=""><NotebookDemo /></div>
        </div>
        <Wave className="text-mist" />
      </section>

      <section className="overflow-hidden bg-mist">
        <div className="wrap py-12 lg:py-16">
          <h2 data-reveal="" className="text-3xl sm:text-4xl">ของในกล่องเครื่องมือ</h2>
          <ul className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            {SKILL_GROUPS.flatMap((g) => g.items).map((skill, i) => (
              <li
                key={skill}
                data-reveal=""
                style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}
                className={`reveal-pop rounded-full px-5 py-2 font-display text-lg shadow-soft transition-[rotate,scale] duration-200 hover:scale-105 hover:rotate-0! sm:px-7 sm:py-3 sm:text-2xl ${PILLS[(i * 2 + Math.floor(i / 3)) % PILLS.length]}`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <Wave className="text-white" />
      </section>

      <section className="wrap pt-12 lg:pt-16">
        <h2 data-reveal="" className="text-3xl sm:text-4xl">ฝากข้อความกับใครดี</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {SOCIALS.map(({ name, handle, href }, i) => (
            <li key={name} data-reveal="">
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center rounded-3xl">
                <span className="relative w-full rounded-3xl bg-sky px-3 py-4 text-center transition-transform group-hover:-translate-y-1.5 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-x-10 after:border-t-12 after:border-x-transparent after:border-t-sky">
                  <span className="block font-display text-xl sm:text-2xl">{name}</span>
                  <span className="block truncate text-sm text-soft">{handle}</span>
                </span>
                <PixelSprite kind={GREETERS[i]} pose={i % 2 ? "idle" : "cheer"} scale={3} className="mt-3" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
