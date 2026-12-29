"use client";
import { Highlighter, Pencil, Trash2, Undo2 } from "lucide-react";
import { useRef, useState } from "react";
import InkCanvas, { type InkHandle } from "./InkCanvas";

const TOOLS = [
  { id: "ink", name: "ปากกากรมท่า", color: "#17324d", size: 4 },
  { id: "blue", name: "ปากกาฟ้า", color: "#2b7fc4", size: 4 },
  { id: "red", name: "ปากกาส้มแดง", color: "#d2452b", size: 4 },
  { id: "mark", name: "ไฮไลต์", color: "#ffd766", size: 20, highlighter: true },
];

/** หน้าสมุดที่เขียนได้จริง ใช้เอนจินเส้นแบบเดียวกับ Happy Write */
export default function NotebookDemo() {
  const ink = useRef<InkHandle>(null);
  const [tool, setTool] = useState(TOOLS[1]);

  return (
    <div className="overflow-hidden rounded-[28px] border-[6px] sm:rounded-[36px] sm:border-[10px] border-white bg-white text-ink shadow-[0_24px_48px_-20px_rgb(23_50_77/0.35)]">
      <div className="flex items-center gap-1 border-b border-line bg-white px-2 py-1">
        {TOOLS.map((t) => (
          <button key={t.id} onClick={() => setTool(t)} aria-label={t.name} aria-pressed={tool.id === t.id} className={`flex size-11 items-center justify-center rounded-full ${tool.id === t.id ? "bg-ink/10" : ""}`}>
            {t.highlighter ? <Highlighter className="size-5" fill={t.color} /> : <Pencil className="size-5" stroke={t.color} />}
          </button>
        ))}
        <span className="grow" />
        <button onClick={() => ink.current?.undo()} aria-label="ย้อนกลับ" className="flex size-11 items-center justify-center rounded-full hover:bg-ink/10"><Undo2 className="size-5" /></button>
        <button onClick={() => ink.current?.clear()} aria-label="ล้างหน้า" className="flex size-11 items-center justify-center rounded-full hover:bg-ink/10"><Trash2 className="size-5" /></button>
      </div>
      <div className="relative h-[264px] bg-[linear-gradient(transparent_43px,#d5e8f7_43px)] [background-size:100%_44px] sm:h-[440px]">
        <p className="hand absolute inset-x-6 top-0 text-2xl leading-[44px] text-[#2b7fc4] sm:inset-x-10 sm:text-3xl sm:leading-[44px]"><span data-reveal="" className="reveal-write block w-fit">เขียนตรงนี้ได้เลย</span><span data-reveal="" className="reveal-write block w-fit">ลองเซ็นชื่อไว้หน่อยไหม</span></p>
        <InkCanvas ref={ink} color={tool.color} size={tool.size} highlighter={tool.highlighter} touch className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}
