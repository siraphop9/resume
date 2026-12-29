"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { glideTo } from "@/lib/glide";

/** ลิงก์ไปส่วนหนึ่งของหน้าแรก ถ้าอยู่หน้าแรกแล้วจะค่อย ๆ เลื่อนลงไปแทนการกระโดด */
export default function SectionLink({ section, onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { section: string }) {
  const home = usePathname() === "/";
  return (
    <Link
      {...rest}
      href={`/#${section}`}
      onClick={(e) => {
        onClick?.(e);
        if (!home || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        glideTo(section);
      }}
    />
  );
}
