"use client";
import { useEffect } from "react";

const RELEASE = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * เปิดหน้าแรกด้วยลิงก์อย่าง /#resume: คงตำแหน่งไว้ที่ส่วนนั้นแม้เนื้อหาด้านบนจะโหลดมาทีหลังแล้วดันหน้าลง
 * ปล่อยทันทีที่ผู้ชมเลื่อนหรือแตะเอง
 */
export default function HoldSection() {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const observer = new ResizeObserver(() => target.scrollIntoView({ block: "start", behavior: "instant" }));
    observer.observe(target.closest("main")!);
    const release = () => {
      observer.disconnect();
      clearTimeout(timer);
      RELEASE.forEach((e) => window.removeEventListener(e, release));
    };
    const timer = setTimeout(release, 10000);
    RELEASE.forEach((e) => window.addEventListener(e, release, { passive: true }));
    return release;
  }, []);
  return null;
}
