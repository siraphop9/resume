"use client";
import { motion } from "framer-motion";

const skills = [
  "Python", "Next.js", "Node.js", "JavaScript", "Tailwind CSS", "HTML", "CSS",
  "Express", "MySQL", "MongoDB", "NoSQL", "PostgreSQL", "PHP", "Laravel",
  "React", "GitHub", "Bootstrap 5", "Machine Learning", "Power BI",
  "UX/UI", "Docker", "Postman", "Figma"
];

const glassStyle = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  backdropFilter: "blur(16px)",
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } }
};
const item = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

export default function Resume() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto px-6 py-24"
    >
      {/* Header */}
      <div className="mb-16">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
          style={{
            border: "1px solid rgba(0,144,255,0.25)",
            background: "rgba(0,144,255,0.1)",
          }}
        >
          <span className="text-sm font-medium" style={{ color: "#0090FF" }}>Overview</span>
        </div>
        <h1
          className="text-5xl font-bold tracking-tight"
          style={{ color: "rgba(255,255,255,0.95)" }}
        >
          Resume
        </h1>
      </div>

      {/* Education */}
      <section className="mb-16">
        <h2 className="text-lg font-semibold mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
          Education
        </h2>
        <div className="rounded-2xl p-6 transition-all" style={glassStyle}>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl"
            style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)" }}
          />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold mb-1" style={{ color: "rgba(255,255,255,0.95)" }}>
                Khon Kaen University
              </h3>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                College of Computing — Information Technology
              </p>
            </div>
            <span
              className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-medium"
              style={{
                background: "rgba(0,144,255,0.12)",
                border: "1px solid rgba(0,144,255,0.2)",
                color: "#0090FF",
              }}
            >
              กำลังศึกษา
            </span>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-lg font-semibold mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
          Skills & Technologies
        </h2>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-2"
        >
          {skills.map((skill) => (
            <motion.button
              key={skill}
              variants={item}
              className="text-sm px-3 py-1.5 rounded-xl cursor-default transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.6)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(0,144,255,0.4)";
                el.style.color = "#5EB1EF";
                el.style.background = "rgba(0,144,255,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.color = "rgba(255,255,255,0.6)";
                el.style.background = "rgba(255,255,255,0.04)";
              }}
            >
              {skill}
            </motion.button>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
}