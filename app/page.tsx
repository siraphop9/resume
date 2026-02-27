"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const auroraStyle = {
  backgroundImage: "linear-gradient(135deg, #0588F0, #0090FF, #5EB1EF, #8EC8F6, #0588F0)",
  backgroundSize: "200% auto",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const glassStyle = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 8px 32px -8px rgba(0,0,0,0.4)",
  backdropFilter: "blur(16px)",
};

// Typing effect
const PHRASES = [
  "Web Developer",
  "IT Student @ KKU",
];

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

      {/* Glow orbs */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #0090FF 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={{ x: [0, 40, -30, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-24 right-16 w-72 h-72 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #5EB1EF 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 w-full">
        <div className="grid items-center justify-center text-center gap-0">

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-8 inline-flex"
          >
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2" style={glassStyle}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <span className="text-sm font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
                ว่างงาน
              </span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-6xl sm:text-7xl font-bold tracking-tight"
          >
            <span className="relative inline-block">
              <span style={auroraStyle}>Siraphop</span>
            </span>
          </motion.h1>

          {/* Typing subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-4 h-8 flex items-center justify-center"
          >
            <span
              className="text-xl font-mono font-medium"
              style={{ color: "#5EB1EF" }}
            >
              {typed}
              <span className="animate-pulse">|</span>
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            เรียน IT ที่ มข. วิทยาลัยการคอมพิวเตอร์{" "}
            <span style={{ color: "rgba(255,255,255,0.7)" }}>College of Computing</span>
            <br />
            <span style={{ color: "rgba(255,255,255,0.3)" }}>
              (ขอบคุณที่เข้ามารับชมครับ)
            </span>
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.5 }}
            className="mx-auto mt-10 flex gap-6 sm:gap-10"
          >
            {[
              { num: "4+", label: "Projects" },
              { num: "10+", label: "Tech Stack" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold" style={auroraStyle}>{stat.num}</div>
                <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/projects">
              <button
                className="relative group inline-flex items-center justify-center gap-2 rounded-xl h-12 min-w-[180px] px-8 text-base font-semibold transition-all"
                style={{
                  background: "#0090FF",
                  color: "#ffffff",
                  boxShadow: "0 0 24px rgba(0,144,255,0.4)",
                }}
              >
                ดูผลงาน
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>

            <Link href="/resume">
              <button
                className="relative group inline-flex items-center justify-center gap-2 rounded-xl h-12 min-w-[180px] px-8 text-base font-medium transition-all"
                style={{ ...glassStyle, color: "rgba(255,255,255,0.8)" }}
              >
                Resume
              </button>
            </Link>
          </motion.div>

          {/* Tech tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mx-auto mt-12 flex flex-wrap justify-center gap-2 max-w-lg"
          >
            {["Next.js", "Node.js", "MongoDB", "Python", "MySQL", "Laravel", "Power BI"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85 + i * 0.05 }}
                className="text-xs px-3 py-1.5 rounded-full font-medium"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.4)",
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