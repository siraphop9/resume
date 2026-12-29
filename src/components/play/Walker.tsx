"use client";
import { useEffect, useRef, useState } from "react";
import { hillAt } from "@/lib/hill";
import PixelSprite, { type PixelKind, type Pose } from "./PixelSprite";

const TRICKS: Pose[] = ["flip", "cheer", "dance"];

interface Props {
  kind: PixelKind;
  scale: number;
  /** วินาทีที่ใช้เดินไปกลับหนึ่งรอบ */
  seconds: number;
  /** จุดเริ่มต้นของรอบ 0–1 */
  offset: number;
  /** คำพูดเมื่อถูกกด */
  says: string;
}

/** ตัวละครที่เดินไปกลับตามขอบล่างของกล่องแม่ กดแล้วหยุดเล่นท่า */
export default function Walker({ kind, scale, seconds, offset, says }: Props) {
  const [trick, setTrick] = useState<Pose | null>(null);
  const next = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const play = () => {
    setTrick(TRICKS[next.current++ % TRICKS.length]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTrick(null), 1900);
  };

  const time = {
    animationDuration: `${seconds}s`,
    animationDelay: `${-seconds * offset}s`,
    animationPlayState: trick ? "paused" : "running",
  };

  const rest = (offset < 0.5 ? offset : 1 - offset) * 2;

  return (
    <div className="stroll pointer-events-none absolute bottom-0 left-0" style={{ width: `calc(100% - ${44 * scale}px)`, ["--rest" as string]: `${rest * 100}%`, ["--rest-hill" as string]: hillAt(rest).toFixed(3), ...time }}>
      <button
        type="button"
        onClick={play}
        aria-label={`ทักทายตัวละคร ${kind}`}
        className="pointer-events-auto relative block"
      >
        {trick && (
          <span className="absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-0.5 text-sm font-semibold bg-white text-ink shadow-md">
            {says}
          </span>
        )}
        <span className="turn block" style={time}>
          <PixelSprite kind={kind} pose={trick ?? "walk"} scale={scale} />
        </span>
      </button>
    </div>
  );
}
