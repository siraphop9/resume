"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Eraser } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { useMotionOn } from "@/lib/motion";
import Clouds from "./Clouds";
import HillWalk from "./HillWalk";
import InkCanvas, { type InkHandle } from "./InkCanvas";
import AppIcon from "@/components/projects/AppIcon";
import SectionLink from "@/components/layout/SectionLink";
import MotionToggle from "./MotionToggle";
import Walker from "./Walker";

const PENS = [
  { color: "#17324d", name: "กรมท่า" },
  { color: "#d2452b", name: "ส้มแดง" },
  { color: "#ffffff", name: "ขาว" },
];

const FINE = "(pointer: fine)";
function subscribe(cb: () => void) {
  const q = window.matchMedia(FINE);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
}

export default function HeroDesk() {
  const desk = useRef<HTMLElement>(null);
  const ink = useRef<InkHandle>(null);
  const [pen, setPen] = useState(PENS[1].color);
  const [drawn, setDrawn] = useState(false);
  // บนจอสัมผัส การลากต้องเป็นการเลื่อนหน้า จึงเปิดให้ลากของเฉพาะเมาส์
  const mouse = useSyncExternalStore(subscribe, () => window.matchMedia(FINE).matches, () => false);

  const on = useMotionOn();

  const loose = (rotate: number, position: string) => ({
    drag: mouse,
    dragConstraints: desk,
    dragElastic: 0.15,
    dragMomentum: false,
    initial: { rotate },
    whileHover: on ? { scale: 1.04 } : undefined,
    whileDrag: { scale: on ? 1.08 : 1, rotate: 0, zIndex: 30 },
    className: `pointer-events-auto absolute select-none pointer-fine:cursor-grab pointer-fine:active:cursor-grabbing ${position}`,
  });

  return (
    <section ref={desk} className="relative isolate flex flex-col overflow-hidden bg-linear-to-b from-sky to-mist lg:min-h-[calc(100dvh-4rem)]">
      <Clouds />
      <InkCanvas ref={ink} color={pen} size={7} onStart={() => setDrawn(true)} className="absolute inset-0 size-full" />

      <div className="wrap pointer-events-none relative grid grow items-center gap-6 pt-6 sm:gap-10 sm:pt-8 lg:grid-cols-[1fr_1.1fr] lg:pt-4">
        <div>
          <h1 className="text-[clamp(2.125rem,5.2vw,4.25rem)]"><span className="enter block">สวัสดีครับ</span><span className="enter block [--d:0.12s]">ผมก้อง</span></h1>
          <p className="enter mt-3 max-w-md [--d:0.26s] text-base sm:mt-4 text-soft sm:text-xl">ทำเว็บและแอปที่มีคนใช้จริง เรียน IT ที่วิทยาลัยการคอมพิวเตอร์ <span className="whitespace-nowrap">ม.ขอนแก่น</span></p>
          <div className="enter mt-5 flex sm:mt-7 [--d:0.38s] flex-wrap gap-3 *:pointer-events-auto">
            <SectionLink section="projects" className="btn btn-main">ดูผลงาน <ArrowRight className="size-4" /></SectionLink>
            <SectionLink section="resume" className="btn btn-plain">เรซูเม่</SectionLink>
          </div>
          <div className="enter pointer-events-auto mt-10 [--d:0.6s] hidden w-fit items-center gap-1 pointer-fine:lg:flex">
            <span className="mr-2 text-soft">{drawn ? "เลือกสีปากกา" : "ลองวาดเล่นบนฟ้า หรือลากภาพดูก็ได้"}</span>
            {PENS.map((p) => (
              <button key={p.color} onClick={() => setPen(p.color)} aria-label={`ปากกาสี${p.name}`} aria-pressed={pen === p.color} className="flex size-10 items-center justify-center rounded-full">
                <span className={`size-6 rounded-full ring-offset-2 ring-offset-sky ${pen === p.color ? "ring-2 ring-ink" : ""}`} style={{ background: p.color }} />
              </button>
            ))}
            {drawn && (
              <button onClick={() => { ink.current?.clear(); setDrawn(false); }} className="flex h-10 items-center gap-1.5 rounded-full px-3 font-medium hover:bg-white/60">
                <Eraser className="size-4" /> ล้าง
              </button>
            )}
          </div>
        </div>

        <div className="relative mx-auto aspect-[1/0.92] w-[88%] max-w-[580px] sm:w-full">
          <div className="enter-pop absolute inset-x-[17%] top-[2%] bottom-[4%] [--d:0.15s]"><div className="blob alive relative size-full overflow-hidden bg-peach">
            <Image src="/me/portrait.webp" alt="ก้องยิ้มถ่ายรูปหน้ากระจก ใส่เสื้อโปโลสีส้มแดง" fill priority sizes="(min-width:1024px) 390px, 62vw" draggable={false} className="object-cover" />
          </div></div>
          <motion.div {...loose(-6, "top-[36%] left-0 w-[25%]")}>
            <div className="enter-pop [--d:0.55s]"><div className="floaty alive relative">
            <Image src="/projects/happy-write/planner.webp" alt="แพลนเนอร์ใน Happy Write บน iPad" width={1000} height={1333} priority draggable={false} sizes="(min-width:1024px) 150px, 25vw" className="screen h-auto w-full" />
              <AppIcon project={{ slug: "happy-write" }} className="absolute -bottom-[7%] -left-[12%] h-auto w-[38%]" />
            </div></div>
          </motion.div>
          <motion.div {...loose(3, "right-0 -bottom-[4%] w-[46%]")}>
            <div className="enter-pop [--d:0.7s]"><div className="floaty alive relative [animation-delay:-3s]">
            <Image src="/projects/linkdonate/dashboard.webp" alt="หน้าแดชบอร์ดของ LinkDonate" width={1600} height={1000} priority draggable={false} sizes="(min-width:1024px) 290px, 46vw" className="screen h-auto w-full" />
              <AppIcon project={{ slug: "linkdonate" }} className="absolute -right-[4%] -bottom-[14%] h-auto w-[24%]" />
            </div></div>
          </motion.div>
          <motion.p {...loose(4, "top-[8%] right-0")}>
            <span className="enter-pop block rounded-3xl rounded-bl-md [--d:1s] bg-white px-4 py-2 font-medium shadow-soft sm:px-5 sm:py-3 sm:text-lg">ตอนนี้ว่างงานครับ</span>
          </motion.p>
        </div>
      </div>

      <div className="pointer-events-none relative">
        <HillWalk>
          <Walker kind="cat" scale={2} seconds={52} offset={0.06} says="สวัสดีครับ" />
          <Walker kind="penguin" scale={2} seconds={64} offset={0.3} says="ลื่นจัง" />
          <Walker kind="wizard" scale={2} seconds={46} offset={0.62} says="เสกเว็บให้ได้" />
          <Walker kind="frog" scale={2} seconds={70} offset={0.86} says="อบ อบ" />
        </HillWalk>
      </div>
      <div className="relative flex justify-center bg-white pt-2 pb-6"><MotionToggle className={on ? "bg-sky hover:bg-[#bfe0f9]" : "btn-main"} /></div>
    </section>
  );
}
