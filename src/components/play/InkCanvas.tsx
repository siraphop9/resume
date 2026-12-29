"use client";
import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { strokePath, type Stroke } from "@/lib/ink";

export interface InkHandle {
  undo: () => void;
  clear: () => void;
}

interface Props {
  ref?: Ref<InkHandle>;
  color: string;
  size: number;
  highlighter?: boolean;
  /** รับนิ้วด้วยหรือไม่ ปิดไว้ในพื้นที่ใหญ่เพื่อไม่ให้ขวางการเลื่อนหน้า */
  touch?: boolean;
  onStart?: () => void;
  className?: string;
}

export default function InkCanvas({ ref, color, size, highlighter, touch = false, onStart, className = "" }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>([]);
  const live = useRef<Stroke | null>(null);
  const frame = useRef(0);

  const draw = () => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = el.width / Math.max(el.clientWidth, 1);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, el.clientWidth, el.clientHeight);
    for (const s of live.current ? [...strokes.current, live.current] : strokes.current) {
      ctx.globalAlpha = s.highlighter ? 0.45 : 1;
      ctx.fillStyle = s.color;
      ctx.fill(strokePath(s));
    }
  };

  useImperativeHandle(ref, () => ({
    undo: () => { strokes.current.pop(); draw(); },
    clear: () => { strokes.current = []; draw(); },
  }));

  useEffect(() => {
    const el = canvas.current!;
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      draw();
    });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame.current); };
  }, []);

  const at = (e: { clientX: number; clientY: number }) => {
    const box = canvas.current!.getBoundingClientRect();
    return [e.clientX - box.left, e.clientY - box.top];
  };

  const finish = () => {
    if (!live.current) return;
    strokes.current.push(live.current);
    live.current = null;
    draw();
  };

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`${touch ? "touch-none" : ""} cursor-crosshair ${className}`}
      onPointerDown={(e) => {
        if (e.button !== 0 || (e.pointerType === "touch" && !touch)) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        live.current = { color, size, highlighter, points: [at(e)] };
        onStart?.();
        draw();
      }}
      onPointerMove={(e) => {
        if (!live.current) return;
        const moves = e.nativeEvent.getCoalescedEvents?.() ?? [];
        for (const m of moves.length ? moves : [e]) live.current.points.push(at(m));
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(draw);
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
    />
  );
}
