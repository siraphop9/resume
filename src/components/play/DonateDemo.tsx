"use client";
/* eslint-disable @next/next/no-img-element -- ไอคอนเล็กขนาดคงที่ ไม่ต้องผ่านตัวย่อภาพ */
import { Building2, Heart, MousePointer2, Radio, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMotionOn } from "@/lib/motion";

/**
 * เดโมของ LinkDonate: ซ้ายคือจอไลฟ์ ขวาคือหน้าโดเนท
 * เคอร์เซอร์สาธิตเล่นวนเองเมื่อเลื่อนมาถึง พอผู้ชมแตะฟอร์มจะหยุดสาธิตแล้วให้ลองกดเอง
 */
const DIR = "/demo/donate";
const CLIPS = [
  { src: `${DIR}/valorant.mp4`, game: "VALORANT" },
  { src: `${DIR}/minecraft.mp4`, game: "Minecraft" },
];

const THEMES = [
  { accent: "#c9b6ff", decor: ["rabbit", "carrot", "cloud", "purple-heart"] },
  { accent: "#ff9fc0", decor: ["heart", "hearts", "sparkling-heart", "purple-heart"] },
  { accent: "#7fe7ff", decor: ["bolt", "robot", "dizzy", "gem"] },
];
const CORNERS = ["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"];

const SCRIPT = [
  { amount: 99, name: "ผู้ใจดี", message: "เป็นกำลังใจให้นะครับ สู้ ๆ!" },
  { amount: 300, name: "พี่หมี", message: "เล่นเก่งมาก ขอไปนอนก่อนนะ" },
  { amount: 150, name: "namtan_x", message: "มาส่งกำลังใจค่ะ" },
];

const TABS = [
  { label: "พร้อมเพย์", icon: "promptpay.png", hint: "สแกน QR PromptPay ด้วยแอปธนาคารใดก็ได้ ระบบตรวจสลิปอัตโนมัติ" },
  { label: "โอนธนาคาร", icon: null, hint: "โอนเข้าบัญชีของสตรีมเมอร์แล้วแนบสลิป ระบบตรวจยอดและบัญชีให้" },
  { label: "ซองอั่งเปา", icon: "truemoney.png", hint: "วางลิงก์ซองอั่งเปา ระบบแลกให้อัตโนมัติ" },
];
const QUICK = [20, 50, 99, 150, 300, 500];
const MIN = 20;
const MAX = 99999;

interface Alert { key: number; name: string; amount: number; message: string }

/** ขอบดำรอบตัวหนังสือแบบเดียวกับแจ้งเตือนบน OBS ใช้เงาซ้อนเพราะ text-stroke กินวรรณยุกต์ไทย */
const OUTLINE = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  return `#000 ${(Math.cos(a) * 2.5).toFixed(2)}px ${(Math.sin(a) * 2.5).toFixed(2)}px 0`;
}).join(",");

function StreamAlert({ alert }: { alert: Alert }) {
  const theme = THEMES[alert.key % THEMES.length];
  return (
    <div key={alert.key} className="alert-bounce relative px-[9cqw] py-[7cqw] text-center text-white" style={{ textShadow: OUTLINE }}>
      {theme.decor.map((name, i) => (
        <img key={name} src={`${DIR}/${name}.webp`} alt="" className={`floaty alive absolute w-[8cqw] max-w-12 drop-shadow-md ${CORNERS[i]}`} style={{ animationDelay: `${-i * 1.7}s` }} />
      ))}
      <p className="font-display text-[clamp(1.35rem,6.4cqw,2.6rem)] leading-tight font-semibold [overflow-wrap:anywhere]" style={{ filter: `drop-shadow(0 0 7px ${theme.accent}a6)` }}>
        <span style={{ color: theme.accent }}>{alert.name}</span> โดเนท <span className="text-[1.18em] whitespace-nowrap"><span style={{ color: theme.accent }}>{alert.amount.toLocaleString("th-TH")}</span> บาท</span>
      </p>
      {alert.message && <p className="mt-2 text-[clamp(1rem,3.6cqw,1.45rem)] leading-snug font-semibold [overflow-wrap:anywhere]">{alert.message}</p>}
    </div>
  );
}

const FIELD = "w-full rounded-2xl border border-[#d7dee8] bg-white px-4 text-base text-ink outline-none focus:border-[#2563eb] focus:ring-3 focus:ring-[#2563eb]/20";

export default function DonateDemo() {
  const motion = useMotionOn();
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const [clip, setClip] = useState(0);
  const [tab, setTab] = useState(0);
  const [name, setName] = useState(SCRIPT[0].name);
  const [amount, setAmount] = useState(String(SCRIPT[0].amount));
  const [message, setMessage] = useState(SCRIPT[0].message);
  const [alert, setAlert] = useState<Alert | null>({ key: 0, ...SCRIPT[0] });
  const [cursor, setCursor] = useState({ x: 0, y: 0, shown: false, down: false });

  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLFormElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const sound = useRef<HTMLAudioElement | null>(null);
  const turn = useRef(0);
  const count = useRef(0);
  const hide = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    observer.observe(stage.current!);
    return () => { observer.disconnect(); clearTimeout(hide.current); window.speechSynthesis?.cancel(); };
  }, []);

  // โหลดและเล่นวิดีโอเฉพาะตอนอยู่ในจอ ถ้าเบราว์เซอร์ไม่ยอมเล่นจะเห็นภาพนิ่งแทน
  useEffect(() => {
    const v = video.current!;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!visible || !motion || saver) return v.pause();
    const src = CLIPS[clip].src;
    if (!v.src.endsWith(src)) v.src = src;
    v.play().catch(() => {});
  }, [visible, motion, clip]);

  useEffect(() => {
    if (!visible || !motion || manual) return;
    const stopped = new AbortController();
    const wait = (ms: number) => new Promise<void>((resolve, reject) => {
      const t = setTimeout(resolve, ms);
      stopped.signal.addEventListener("abort", () => { clearTimeout(t); reject(stopped.signal.reason); }, { once: true });
    });
    const pointAt = async (selector: string) => {
      const to = panel.current!.querySelector(selector)!.getBoundingClientRect();
      const from = panel.current!.getBoundingClientRect();
      setCursor({ x: to.left - from.left + to.width / 2, y: to.top - from.top + to.height / 2, shown: true, down: false });
      await wait(850);
    };
    const press = async () => {
      setCursor((c) => ({ ...c, down: true }));
      await wait(170);
      setCursor((c) => ({ ...c, down: false }));
    };

    const run = async () => {
      await wait(900);
      while (true) {
        const step = SCRIPT[turn.current % SCRIPT.length];
        setAlert(null);
        setName(step.name);
        setMessage("");
        await pointAt(`[data-amount="${step.amount}"]`);
        await press();
        setAmount(String(step.amount));
        await pointAt("textarea");
        for (let i = 1; i <= step.message.length; i++) {
          setMessage(step.message.slice(0, i));
          await wait(36);
        }
        await wait(300);
        await pointAt("[data-confirm]");
        await press();
        setAlert({ key: count.current++, ...step });
        turn.current++;
        await wait(5200);
        setCursor((c) => ({ ...c, shown: false }));
        setClip((c) => (c + 1) % CLIPS.length);
        await wait(700);
      }
    };
    run().catch(() => setCursor((c) => ({ ...c, shown: false, down: false })));
    return () => stopped.abort();
  }, [visible, motion, manual]);

  /** ผู้ชมแตะฟอร์มครั้งแรก: หยุดสาธิต คืนข้อความที่กำลังพิมพ์ค้างให้เต็ม */
  const takeOver = () => {
    if (manual) return;
    setManual(true);
    const step = SCRIPT[turn.current % SCRIPT.length];
    if (step.message.startsWith(message)) setMessage(step.message);
  };

  const donate = (e: React.FormEvent) => {
    e.preventDefault();
    clearTimeout(hide.current);
    setAlert({ key: count.current++, name: name.trim() || "ไม่ระบุชื่อ", amount: Number(amount), message: message.trim() });
    hide.current = setTimeout(() => setAlert(null), 7000);
    sound.current ??= new Audio(`${DIR}/alert.mp3`);
    sound.current.volume = 0.5;
    sound.current.currentTime = 0;
    sound.current.play().catch(() => {});
    // บนมือถือจอไลฟ์อยู่เหนือฟอร์ม พากลับขึ้นไปดูแจ้งเตือน
    if (stage.current!.getBoundingClientRect().top < 64) stage.current!.scrollIntoView({ block: "start", behavior: motion ? "smooth" : "instant" });
  };

  const speak = () => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    const line = new SpeechSynthesisUtterance(`${name.trim() || "ไม่ระบุชื่อ"} โดเนท ${amount || MIN} บาท ${message}`);
    line.lang = "th-TH";
    const thai = synth.getVoices().find((v) => v.lang.startsWith("th"));
    if (thai) line.voice = thai;
    synth.speak(line);
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <div ref={stage} className="relative isolate min-h-[270px] sm:min-h-[340px] scroll-mt-20 overflow-hidden rounded-[32px] bg-[#234a6e] [container-type:inline-size] lg:col-span-3">
        <video ref={video} muted loop playsInline preload="none" poster={`${DIR}/poster.webp`} aria-hidden="true" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-bold text-white">
          <span className="flex items-center gap-1 rounded-md bg-[#dc2626] px-2 py-1"><Radio className="size-3.5" /> LIVE</span>
          <span className="rounded-md bg-black/50 px-2 py-1">{CLIPS[clip].game}</span>
        </div>
        {/* อ่านออกเสียงให้โปรแกรมอ่านหน้าจอเฉพาะตอนผู้ชมกดเอง ไม่ใช่ตอนสาธิตวน */}
        <div role={manual ? "status" : undefined} className="absolute inset-x-0 top-14 flex justify-center px-3">{alert && <StreamAlert key={alert.key} alert={alert} />}</div>
      </div>

      <form ref={panel} onSubmit={donate} onPointerDownCapture={takeOver} onFocusCapture={takeOver} className="relative overflow-hidden rounded-[32px] border border-[#d7dee8] bg-white lg:col-span-2">
        <div className="flex items-center gap-2 border-b border-[#d7dee8] bg-[#f5f7fa] px-5 py-3" aria-hidden="true">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="size-3 rounded-full" style={{ background: c }} />)}
          <span className="ml-2 grow truncate rounded-xl border border-[#d7dee8] bg-white px-4 py-1 text-sm text-soft">linkdonate.com/maligaming</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[#e8f0ff] text-lg font-bold text-[#2563eb]" aria-hidden="true">มะ</span>
            <p className="leading-snug"><span className="block font-bold">น้องมะลิเกมมิ่ง</span><span className="text-sm text-soft">@maligaming</span></p>
          </div>

          <div role="group" aria-label="ช่องทางโอน" className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-[#d7dee8] p-1">
            {TABS.map((t, i) => (
              <button key={t.label} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} className={`flex min-h-10 items-center justify-center gap-1.5 rounded-full px-1 text-sm font-semibold whitespace-nowrap transition-colors max-[389px]:gap-1 max-[389px]:text-[13px] max-[359px]:text-xs max-[359px]:*:hidden ${tab === i ? "bg-[#2563eb] text-white" : "hover:bg-[#eef3fb]"}`}>
                {t.icon ? <img src={`${DIR}/${t.icon}`} alt="" className="size-4 shrink-0 object-contain" /> : <Building2 className="size-4 shrink-0" />}{t.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-soft lg:min-h-[2.9em]">{TABS[tab].hint}</p>

          <label className="mt-3 block text-sm font-semibold">ชื่อของคุณ
            <input value={name} onFocus={(e) => e.target.select()} onChange={(e) => setName(e.target.value)} maxLength={16} autoComplete="off" placeholder="ไม่ระบุชื่อ" className={`${FIELD} mt-1 h-11 font-normal`} />
          </label>

          <fieldset className="mt-3">
            <legend className="text-sm font-semibold">จำนวน (บาท) ขั้นต่ำ {MIN}</legend>
            <div className="mt-1 grid grid-cols-6 gap-1.5">
              {QUICK.map((q) => (
                <button key={q} type="button" data-amount={q} aria-pressed={amount === String(q)} onClick={() => setAmount(String(q))} className={`h-10 rounded-xl border text-sm font-bold transition-[scale,background-color] duration-200 ${amount === String(q) ? "scale-105 border-transparent bg-[#2563eb] text-white" : "border-[#d7dee8] hover:bg-[#eef3fb]"}`}>{q}</button>
              ))}
            </div>
            <span className="relative mt-2 block">
              <span aria-hidden="true" className="absolute top-1/2 left-4 -translate-y-1/2 font-bold text-soft">฿</span>
              <input type="number" inputMode="numeric" required min={MIN} max={MAX} step={1} value={amount} onFocus={(e) => e.target.select()} onChange={(e) => setAmount(e.target.value)} aria-label="จำนวนเงินเอง" className={`${FIELD} no-spin h-12 border-[#2563eb] pl-10 text-xl! font-bold text-[#2563eb]!`} />
            </span>
          </fieldset>

          <label className="mt-3 block text-sm font-semibold">ข้อความ
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={60} rows={2} className={`${FIELD} mt-1 block resize-none py-2 font-normal`} />
          </label>

          <button data-confirm="" className={`btn mt-4 w-full bg-[#2563eb] text-white ${cursor.down ? "scale-[0.97]" : ""}`}><Heart className="size-4 fill-white" /> ยืนยันการโดเนท ฿{Number(amount || 0).toLocaleString("th-TH")}</button>
          <button type="button" onClick={speak} className="mx-auto mt-1 flex min-h-11 items-center gap-2 px-3 text-sm font-semibold hover:text-[#2563eb]"><Volume2 className="size-4" /> ทดสอบเสียงอ่านข้อความโดเนท</button>
          <p className="text-center text-sm text-soft">เดโมเท่านั้น ไม่มีการโอนเงินจริง ลองกดเองได้เลย</p>
        </div>

        <span aria-hidden="true" className="pointer-events-none absolute z-10 transition-[left,top,opacity,scale] duration-700 ease-out" style={{ left: cursor.x, top: cursor.y, opacity: cursor.shown ? 1 : 0, scale: cursor.down ? 0.8 : 1 }}>
          {cursor.down && <span className="absolute -inset-3 animate-ping rounded-full border-2 border-[#2563eb]" />}
          <MousePointer2 className="size-6 fill-[#111827] text-white drop-shadow-md" />
        </span>
      </form>
    </div>
  );
}
