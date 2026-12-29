import { motionOn } from "./motion";

const STOP = ["wheel", "touchstart", "keydown"] as const;

/** ค่อย ๆ เลื่อนหน้าไปยังส่วนที่ระบุ ผู้ใช้เลื่อนเองเมื่อไหร่จะหยุดทันที */
export function glideTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const from = window.scrollY;
  const goal = () => target.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(target).scrollMarginTop);
  const land = () => target.focus({ preventScroll: true });
  if (!motionOn()) {
    window.scrollTo({ top: goal(), behavior: "instant" });
    return land();
  }

  // ไกลขึ้นใช้เวลานานขึ้นนิดหน่อย จะได้ไม่พุ่งเร็วเกินไป
  const duration = Math.min(2600, 1200 + Math.abs(goal() - from) * 0.25);
  let stopped = false;
  const stop = () => { stopped = true; };
  STOP.forEach((e) => window.addEventListener(e, stop, { once: true, passive: true }));
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const ease = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    if (!stopped) window.scrollTo({ top: from + (goal() - from) * ease, behavior: "instant" });
    if (!stopped && t < 1) return requestAnimationFrame(step);
    STOP.forEach((e) => window.removeEventListener(e, stop));
    if (!stopped) land();
  };
  requestAnimationFrame(step);
}
