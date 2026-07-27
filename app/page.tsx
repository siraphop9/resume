"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const accentStyle = {
  backgroundImage: "linear-gradient(135deg, #4F8EF7 0%, #7C5FF5 50%, #38BDF8 100%)",
  backgroundSize: "200% auto",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const glassStyle = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.07)",
  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.05), 0 4px 24px -4px rgba(0,0,0,0.3)",
  backdropFilter: "blur(16px)",
};

const PHRASES = ["Web Developer", "IT Student @ KKU"];

function useTyping(phrases: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx((p) => (p + 1) % phrases.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx, phrases, speed, pause]);

  return display;
}

export default function Home() {
  const typed = useTyping(PHRASES);

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden py-20">

      {/* Soft ambient glow — top */}
      <div
        className="pointer-events-none absolute -top-60 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(79,142,247,0.12) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      {/* Soft ambient glow — bottom-right */}
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-20 right-10 w-64 h-64 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(124,95,245,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <div className="grid items-center justify-center text-center gap-0">

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-8 inline-flex"
          >
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2"
              style={glassStyle}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm font-medium" style={{ color: "rgba(200,215,255,0.65)" }}>
                ว่างงาน
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="text-6xl sm:text-7xl font-bold tracking-tight"
          >
            <span style={accentStyle}>Siraphop</span>
          </motion.h1>

          {/* Typing subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            className="mt-4 h-8 flex items-center justify-center"
          >
            <span
              className="text-xl font-mono font-medium"
              style={{ color: "#7C5FF5" }}
            >
              {typed}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed"
            style={{ color: "rgba(200,210,245,0.5)" }}
          >
            เรียน IT ที่ มข. วิทยาลัยการคอมพิวเตอร์{" "}
            <span style={{ color: "rgba(200,215,255,0.75)" }}>College of Computing</span>
            <br />
            <span style={{ color: "rgba(200,210,245,0.35)" }}>(ขอบคุณที่เข้ามารับชมครับ)</span>
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mx-auto mt-10 flex gap-10"
          >
            {[
              { num: "4+", label: "Projects" },
              { num: "10+", label: "Tech Stack" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold" style={accentStyle}>{stat.num}</div>
                <div className="text-xs mt-1" style={{ color: "rgba(200,210,245,0.35)" }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/projects">
              <button
                className="group inline-flex items-center justify-center gap-2 rounded-xl h-12 min-w-[168px] px-8 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                  color: "#ffffff",
                  boxShadow: "0 0 28px rgba(79,142,247,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                }}
              >
                ดูผลงาน
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>

            <Link href="/resume">
              <button
                className="group inline-flex items-center justify-center gap-2 rounded-xl h-12 min-w-[168px] px-8 text-base font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{ ...glassStyle, color: "rgba(200,215,255,0.8)" }}
              >
                Resume
              </button>
            </Link>
          </motion.div>

          {/* Tech tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.78, duration: 0.6 }}
            className="mx-auto mt-12 flex flex-wrap justify-center gap-2 max-w-lg"
          >
            {["Next.js", "Node.js", "MongoDB", "Python", "MySQL", "Laravel", "Power BI"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.82 + i * 0.05 }}
                className="text-xs px-3 py-1.5 rounded-full font-medium"
                style={{
                  background: "rgba(79,142,247,0.06)",
                  border: "1px solid rgba(79,142,247,0.15)",
                  color: "rgba(180,200,255,0.55)",
                }}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}