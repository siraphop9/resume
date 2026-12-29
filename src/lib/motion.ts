import { useSyncExternalStore } from "react";
import { MOTION_KEY } from "./motion-script";

const listeners = new Set<() => void>();

export const motionOn = () => document.documentElement.dataset.motion === "on";

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try { localStorage.setItem(MOTION_KEY, on ? "on" : "off"); } catch { /* โหมดส่วนตัวบางเบราว์เซอร์ไม่ให้เก็บ */ }
  listeners.forEach((cb) => cb());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

export const useMotionOn = () => useSyncExternalStore(subscribe, motionOn, () => true);
