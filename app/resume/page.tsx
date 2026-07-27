"use client";
import { motion } from "framer-motion";

const skills = [
  "Python", "Next.js", "Node.js", "JavaScript", "Tailwind CSS", "HTML", "CSS",
  "Express", "MySQL", "MongoDB", "NoSQL", "PostgreSQL", "PHP", "Laravel",
  "React", "GitHub", "Bootstrap 5", "Machine Learning", "Power BI",
  "UX/UI", "Docker", "Postman", "Figma"
];

const glassStyle = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.07)",
  backdropFilter: "blur(16px)",
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.025 } }
};
const item = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28 } }
};

export default function Resume() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="max-w-3xl mx-auto px-6 py-24"
    >
      {/* Header */}
      <div className="mb-16">
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
          style={{
            border: "1px solid rgba(79,142,247,0.2)",
            background: "rgba(79,142,247,0.07)",
          }}
        >
          <span className="text-sm font-medium" style={{ color: "#7C9EF9" }}>Overview</span>
        </div>
        <h1
          className="text-5xl font-bold tracking-tight"
          style={{ color: "rgba(230,235,255,0.95)" }}
        >
          Resume
        </h1>
      </div>

      {/* Education */}
      <section className="mb-16">
        <h2
          className="text-sm font-semibold mb-4 uppercase tracking-widest"
          style={{ color: "rgba(180,195,240,0.4)" }}
        >
          Education
        </h2>
        <div className="rounded-2xl p-6 transition-all" style={glassStyle}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold mb-1" style={{ color: "rgba(225,232,255,0.95)" }}>
                Khon Kaen University
              </h3>
              <p className="text-sm" style={{ color: "rgba(180,195,240,0.5)" }}>
                College of Computing — Information Technology
              </p>
            </div>
            <span
              className="text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-medium"
              style={{
                background: "rgba(79,142,247,0.08)",
                border: "1px solid rgba(79,142,247,0.2)",
                color: "#7C9EF9",
              }}
            >
              กำลังศึกษา
            </span>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2
          className="text-sm font-semibold mb-4 uppercase tracking-widest"
          style={{ color: "rgba(180,195,240,0.4)" }}
        >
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
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "rgba(180,200,255,0.55)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(79,142,247,0.3)";
                el.style.color = "#7C9EF9";
                el.style.background = "rgba(79,142,247,0.07)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(255,255,255,0.07)";
                el.style.color = "rgba(180,200,255,0.55)";
                el.style.background = "rgba(255,255,255,0.03)";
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