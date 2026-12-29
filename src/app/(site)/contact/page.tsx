import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/SocialIcon";
import { SOCIALS } from "@/config/site";

export const metadata: Metadata = { title: "ติดต่อ" };

export default function ContactPage() {
  return (
    <div className="grow bg-linear-to-b from-sky to-white">
      <div className="wrap grid gap-10 py-12 lg:grid-cols-[1fr_1.3fr] lg:py-24">
        <div>
          <h1 className="text-4xl sm:text-5xl">ทักมาคุยกันได้เลย</h1>
          <p className="mt-4 max-w-sm text-lg text-soft">เลือกช่องทางที่สะดวกได้เลยครับ</p>
          <Image src="/me/faces.webp" alt="ก้องยิ้มเก้าแบบผ่านเอฟเฟกต์กล้อง" width={1200} height={860} sizes="(min-width:1024px) 440px, 90vw" className="mt-8 h-auto w-full max-w-md -rotate-2 enter-pop rounded-[28px] border-8 border-white shadow-soft" />
        </div>
        <ul className="grid gap-4">
          {SOCIALS.map(({ name, handle, href }, i) => (
            <li key={name} className="enter" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-3xl bg-white p-4 shadow-soft transition-[translate] duration-300 hover:-translate-y-1 sm:gap-5 sm:p-5">
                <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-sky"><SocialIcon name={name} className="size-6" /></span>
                <span className="min-w-0 grow">
                  <span className="block font-display text-xl sm:text-2xl">{name}</span>
                  <span className="block truncate text-soft">{handle}</span>
                </span>
                <ArrowUpRight className="size-6 shrink-0 text-coral transition-[translate] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
