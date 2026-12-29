"use client";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { motionOn, useMotionOn } from "@/lib/motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * ครอบเนื้อหาหน้า: เปลี่ยนหน้าแล้วค่อย ๆ เลื่อนขึ้น และให้ทุกอย่างที่มี data-reveal โผล่เมื่อเลื่อนมาถึง
 * ของที่อยู่ในจอแล้วไม่ถูกซ่อน และถ้า JS ไม่ทำงาน เนื้อหาจะแสดงครบตามปกติ
 */
export default function PageMotion({ children }: { children: React.ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const last = useRef(pathname);
  const on = useMotionOn();

  useIsoLayoutEffect(() => {
    const el = main.current!;
    if (!motionOn()) return;
    if (last.current !== pathname) {
      last.current = pathname;
      el.animate([{ opacity: 0, translate: "0 18px" }, {}], { duration: 420, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    }

    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        const item = target as HTMLElement;
        item.style.animationDelay = `${Math.min(i, 12) * 65}ms`;
        item.dataset.reveal = "in";
        observer.unobserve(item);
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    const seen = new Set<HTMLElement>();
    const items: HTMLElement[] = [];
    const scan = () => {
      for (const item of el.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (seen.has(item)) continue;
        seen.add(item);
        if (item.getBoundingClientRect().top <= window.innerHeight) continue;
        item.dataset.reveal = "wait";
        items.push(item);
        observer.observe(item);
      }
    };
    scan();
    // เนื้อหาที่มาทีหลัง เช่น ผลงานจากฐานข้อมูล
    const late = new MutationObserver(scan);
    late.observe(el, { childList: true, subtree: true });
    return () => {
      late.disconnect();
      observer.disconnect();
      for (const item of items) if (item.dataset.reveal === "wait") item.dataset.reveal = "";
    };
  }, [pathname, on]);

  return <main ref={main} className="flex grow flex-col">{children}</main>;
}
