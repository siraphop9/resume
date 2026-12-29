"use client";
import { Pause, Play } from "lucide-react";
import { setMotion, useMotionOn } from "@/lib/motion";

export default function MotionToggle({ className = "" }: { className?: string }) {
  const on = useMotionOn();
  const Icon = on ? Pause : Play;
  return (
    <button onClick={() => setMotion(!on)} className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium ${className}`}>
      <Icon className="size-4" /> {on ? "หยุดการเคลื่อนไหว" : "เปิดการเคลื่อนไหว"}
    </button>
  );
}
