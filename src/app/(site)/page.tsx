import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HoldSection from "@/components/layout/HoldSection";
import Wave from "@/components/layout/Wave";
import DonateDemo from "@/components/play/DonateDemo";
import HeroDesk from "@/components/play/HeroDesk";
import NotebookDemo from "@/components/play/NotebookDemo";
import PixelSprite, { type PixelKind } from "@/components/play/PixelSprite";
import AppIcon from "@/components/projects/AppIcon";
import OlderProjects, { OlderProjectsLoading } from "@/components/sections/OlderProjects";
import ResumeSection from "@/components/sections/ResumeSection";
import { SOCIALS } from "@/config/site";
import { SHOWCASE, type ShowcaseProject } from "@/content/showcase";

export const dynamic = "force-dynamic";

const [linkdonate, happyWrite] = SHOWCASE;

const GREETERS: PixelKind[] = ["dog", "bunny", "frog", "ninja"];

function Intro({ project: p }: { project: ShowcaseProject }) {
  return (
    <div data-reveal="">
      <div className="flex items-center gap-4">
        <AppIcon project={p} className="size-16 sm:size-20" />
        <h2 className="text-4xl sm:text-5xl">{p.title}</h2>
      </div>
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
      <HoldSection />
      <HeroDesk />

      <div id="projects" tabIndex={-1} aria-label="ผลงาน" role="region" className="scroll-mt-16 outline-none">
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
          <Wave className="text-white" />
        </section>

        <Suspense fallback={<OlderProjectsLoading />}><OlderProjects /></Suspense>
        <Wave className="text-mist" />
      </div>

      <div className="bg-mist">
        <ResumeSection />
        <Wave className="text-white" />
      </div>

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
