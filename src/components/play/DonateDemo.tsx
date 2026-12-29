"use client";
import { useEffect, useRef, useState } from "react";
import { PIXEL_KINDS, type PixelKind } from "./PixelSprite";
import Walker from "./Walker";

const AMOUNTS = [20, 50, 99, 150];
const GOAL = 500;
const MAX_WALKERS = 6;

const COINS = Array.from({ length: 12 }, (_, i) => ({ left: 6 + i * 8, dx: ((i * 37) % 60) - 30, delay: ((i * 7) % 12) * 0.05 }));

interface Donation {
  id: number;
  name: string;
  amount: number;
  kind: PixelKind;
}

const FIRST: Donation = { id: 0, name: "ผู้ใจดี", amount: 99, kind: "cat" };

/** จำลองหน้าจอไลฟ์ของ LinkDonate: กดโดเนทแล้วแจ้งเตือนเด้งและมีตัวละครเดินเข้าฉาก */
export default function DonateDemo() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState(99);
  const [donations, setDonations] = useState<Donation[]>([FIRST]);
  const [alert, setAlert] = useState<Donation | null>(FIRST);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const total = donations.reduce((sum, d) => sum + d.amount, 0);
  const progress = Math.min(100, Math.round((total / GOAL) * 100));

  const donate = (e: React.FormEvent) => {
    e.preventDefault();
    const id = donations.length;
    const donation = { id, name: name.trim() || "ไม่ระบุชื่อ", amount, kind: PIXEL_KINDS[id % PIXEL_KINDS.length] };
    setDonations((all) => [...all, donation]);
    setAlert(donation);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAlert(null), 5000);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-[28px] bg-[#234a6e] text-white sm:min-h-[420px]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(#ffffff_1px,transparent_1.5px)] [background-size:46px_46px] opacity-25" />
        <div className="flex items-center gap-4 p-4">
          <span className="rounded-full bg-coral px-2 text-sm font-bold">LIVE</span>
          <div className="grow">
            <div className="flex justify-between text-sm font-medium"><span>เป้าหมายวันนี้</span><span className="tabular-nums">{total.toLocaleString("th-TH")} / {GOAL} บาท</span></div>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-peach transition-[width] duration-700" style={{ width: `${progress}%` }} /></div>
          </div>
        </div>
        {alert && alert.id > 0 && (
          <div key={alert.id} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10">
            {COINS.map((c) => (
              <span key={c.left} className="coin absolute size-6 rounded-full border-4 border-[#f0b64a] bg-[#ffd766]" style={{ left: `${c.left}%`, animationDelay: `${c.delay}s`, ["--dx" as string]: `${c.dx}px` }} />
            ))}
          </div>
        )}
        <div role="status" className="flex grow items-center justify-center px-4 pb-32 text-center">
          {alert && (
            <div key={alert.id} className="alert-pop">
              <p className="font-display text-3xl leading-tight font-semibold [overflow-wrap:anywhere] [text-shadow:0_4px_0_#17324d99] sm:text-5xl">
                <span className="text-[#ffcbb8]">{alert.name}</span> โดเนท <span className="text-[#ffcbb8]">{alert.amount}</span> บาท
              </p>
              <p className="mt-2 text-lg">ขอบคุณมากครับ</p>
            </div>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-8 border-t-4 border-[#a9dba6] bg-[#74b87b]" />
        <div className="absolute inset-x-3 bottom-7 h-20">
          {donations.slice(-MAX_WALKERS).map((d) => (
            <Walker key={d.id} kind={d.kind} scale={d.amount >= 99 ? 2.5 : 2} seconds={26 + (d.id % 5) * 5} offset={(0.12 + d.id * 0.17) % 0.45} label={d.name} lift={(d.id % 3) * 22 - 22} />
          ))}
        </div>
      </div>

      <form onSubmit={donate} className="flex flex-col gap-4 rounded-[28px] bg-mist p-5 text-ink">
        <p className="font-display text-xl">ลองโดเนทดู</p>
        <label className="font-medium">
          ชื่อของคุณ
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={16} placeholder="ไม่ระบุชื่อ" autoComplete="off" className="mt-1 h-12 w-full rounded-2xl border-2 border-line bg-white px-4 text-base font-normal" />
        </label>
        <fieldset className="grid grid-cols-4 gap-2 lg:grid-cols-2">
          <legend className="mb-1 font-medium">จำนวนเงิน (บาท)</legend>
          {AMOUNTS.map((a) => (
            <label key={a} className="flex h-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-line bg-white font-semibold has-checked:border-coral has-checked:bg-blush has-focus-visible:outline-3">
              <input type="radio" name="amount" checked={amount === a} onChange={() => setAmount(a)} className="sr-only" />{a}
            </label>
          ))}
        </fieldset>
        <button className="btn mt-auto btn-main">โดเนท {amount} บาท</button>
        <p className="text-sm text-soft">เดโมเท่านั้น ไม่มีการโอนเงินจริง</p>
      </form>
    </div>
  );
}
