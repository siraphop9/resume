import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import AppIcon from "@/components/projects/AppIcon";
import Wave from "@/components/layout/Wave";
import { SHOWCASE } from "@/content/showcase";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SHOWCASE.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = SHOWCASE.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = SHOWCASE.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = SHOWCASE[i];
  const next = SHOWCASE[(i + 1) % SHOWCASE.length];
  const portrait = p.shape === "portrait";
  const size = portrait ? { width: 1000, height: 1333 } : { width: 1600, height: 1000 };
  // แนวนอน: ภาพแรกอยู่ในส่วนหัวแล้ว
  const gallery = portrait ? p.shots : p.shots.slice(1);

  return (
    <article>
      <header className="bg-linear-to-b from-sky to-mist">
        <div className="wrap py-10 lg:py-14">
          <Link href="/#projects" className="-ml-1 inline-flex min-h-11 items-center gap-2 font-medium">
            <ArrowLeft className="size-4" /> ผลงานทั้งหมด
          </Link>
          <div className="enter mt-4 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <AppIcon project={p} className="size-20 sm:size-24" />
                <h1 className="text-5xl sm:text-6xl">{p.title}</h1>
              </div>
              <p className="mt-4 text-xl font-medium sm:text-2xl">{p.headline}</p>
              <p className="mt-4 max-w-prose text-lg text-soft">{p.summary}</p>
              <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-main mt-8">
                {p.link.label} <ArrowUpRight className="size-4" />
              </a>
            </div>
            <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
              {p.facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end lg:flex-row-reverse lg:items-baseline lg:gap-4">
                  <dt className="text-sm text-soft sm:text-base">{f.label}</dt>
                  <dd className="font-display text-4xl text-coral lg:w-28 lg:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {!portrait && <Image src={p.shots[0].src} alt={p.shots[0].alt} {...size} priority sizes="(min-width:1200px) 1104px, 90vw" className="screen mt-12 h-auto w-full" />}
        </div>
        <Wave className="text-white" />
      </header>

      <section className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
        <h2 className="text-3xl">ทำอะไรได้บ้าง</h2>
        <dl className="grid gap-8 sm:grid-cols-2">
          {p.features.map((f) => (
            <div key={f.title} data-reveal="">
              <dt className="font-display text-xl font-medium">{f.title}</dt>
              <dd className="mt-1 text-soft">{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Wave className="text-blush" />
      <section className="bg-blush">
        <div className="wrap py-16 lg:py-24">
          <h2 className="text-3xl">หน้าจอจริง</h2>
          <div className={`mt-8 grid gap-x-6 gap-y-10 ${portrait ? "grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {gallery.map((s) => (
              <figure key={s.src} data-reveal="">
                <Image src={s.src} alt={s.alt} {...size} sizes={portrait ? "(min-width:1024px) 352px, 45vw" : "(min-width:640px) 540px, 90vw"} className="screen h-auto w-full" />
                <figcaption className="mt-3 font-medium">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <Wave className="text-white" />
      </section>

      <section className="wrap grid gap-4 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl">สร้างด้วย</h2>
        <p className="text-lg text-soft">{p.techStack.join(", ")}</p>
      </section>

      <div data-reveal="" className="wrap pb-10">
      <Link href={`/projects/${next.slug}`} className="group block rounded-[32px] bg-sky transition-colors hover:bg-[#bfe0f9]">
        <span className="flex items-center justify-between gap-6 px-6 py-8 sm:px-10">
          <AppIcon project={next} className="size-16 sm:size-20" />
          <span className="grow">
            <span className="block">โปรเจกต์ถัดไป</span>
            <span className="font-display text-3xl sm:text-4xl">{next.title}</span>
          </span>
          <ArrowRight className="size-10 shrink-0 transition-transform group-hover:translate-x-2" />
        </span>
      </Link>
      </div>
    </article>
  );
}
