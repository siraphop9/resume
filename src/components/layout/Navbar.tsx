"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useMotionOn } from "@/lib/motion";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/projects", label: "ผลงาน" },
  { href: "/resume", label: "เรซูเม่" },
  { href: "/contact", label: "ติดต่อ" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const on = useMotionOn();

  const links = (place: string) => LINKS.map(({ href, label }) => {
    const active = pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={`relative flex min-h-11 items-center rounded-full px-5 font-medium ${active ? "" : "transition-colors hover:bg-white/60"}`}
      >
        {active && <motion.span layoutId={`${place}-pill`} transition={on ? { type: "spring", stiffness: 420, damping: 32 } : { duration: 0 }} className="absolute inset-0 rounded-full bg-white" />}
        <span className="relative">{label}</span>
      </Link>
    );
  });

  return (
    <header className="no-print sticky top-0 z-50 bg-sky">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl">
          Siraphop
        </Link>
        <nav aria-label="เมนูหลัก" className="hidden gap-1 sm:flex">{links("top")}</nav>
        <button
          className="-mr-2 flex size-11 items-center justify-center sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="เมนูหลัก" className="fade-in wrap absolute inset-x-0 top-16 grid gap-1 bg-sky pb-5 shadow-lg sm:hidden">
          {links("menu")}
        </nav>
      )}
    </header>
  );
}
