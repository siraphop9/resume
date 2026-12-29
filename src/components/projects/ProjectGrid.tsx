"use client";
/* eslint-disable @next/next/no-img-element -- ภาพจากแอดมินเป็น URL ภายนอกที่ไม่รู้โดเมนล่วงหน้า */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { projectImage } from "@/lib/image";
import type { Project } from "@/types/project";

function Gallery({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0);
  if (images.length === 0) return null;
  const go = (d: number) => setCurrent((c) => (c + d + images.length) % images.length);

  return (
    <div>
      <img key={current} src={projectImage(images[current], 1600)} alt={`${title} ภาพที่ ${current + 1}`} className="fade-in aspect-video w-full rounded-xl bg-mist object-contain" />
      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button onClick={() => go(-1)} aria-label="ภาพก่อนหน้า" className="flex size-11 items-center justify-center rounded-full bg-mist"><ChevronLeft /></button>
          <span aria-live="polite" className="tabular-nums">{current + 1} / {images.length}</span>
          <button onClick={() => go(1)} aria-label="ภาพถัดไป" className="flex size-11 items-center justify-center rounded-full bg-mist"><ChevronRight /></button>
        </div>
      )}
    </div>
  );
}

// การ์ดแถวคี่ใหญ่สลับเล็ก แถวคู่กลับกัน
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];
const TILTS = [-0.8, 1.2, 1, -0.6, -1, 0.8];

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  return (
    <section className="overflow-x-clip"><div className="wrap py-8 sm:py-12 lg:py-16">
      <h2 data-reveal="" suppressHydrationWarning className="text-2xl sm:text-4xl">อัลบั้มงานเก่า</h2>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-10 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-6">
        {projects.map((p, i) => (
          <li key={p._id} data-reveal="" suppressHydrationWarning className={SPANS[i % SPANS.length]}>
            <button onClick={() => setSelected(p)} className="group flex h-full w-full flex-col sm:block rounded-[20px] bg-mist p-2 pb-3.5 sm:h-auto sm:rounded-[28px] text-left text-ink shadow-soft transition-[rotate,scale] duration-200 hover:scale-[1.02] hover:rotate-0! sm:p-4 sm:pb-8" style={{ rotate: `${TILTS[i % TILTS.length]}deg` }}>
              <span className="block overflow-hidden rounded-[14px] sm:rounded-[18px] bg-white"><img src={projectImage(p.coverImage, 800)} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-106" /></span>
              <span className="mt-2.5 line-clamp-3 px-1 font-display text-[15px] leading-snug group-hover:underline sm:mt-4 sm:line-clamp-none sm:px-2 sm:text-2xl sm:leading-8">{p.title}</span>
              <span className="mx-2 mt-1 hidden text-soft sm:line-clamp-2">{p.description}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[92dvh] w-[min(820px,94vw)] rounded-[28px] bg-white text-ink"
      >
        {selected && (
          <div className="p-5 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4">
              <h2 id="project-title" className="text-2xl sm:text-3xl">{selected.title}</h2>
              <button onClick={() => dialog.current?.close()} aria-label="ปิด" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist"><X /></button>
            </div>
            <Gallery key={selected.id} images={selected.gallery?.length ? selected.gallery : [selected.coverImage]} title={selected.title} />
            <p className="mt-6 whitespace-pre-line">{selected.description}</p>
            {selected.techStack?.length > 0 && <p className="mt-4 text-soft">สร้างด้วย {selected.techStack.join(", ")}</p>}
          </div>
        )}
      </dialog>
      </div>
    </section>
  );
}
