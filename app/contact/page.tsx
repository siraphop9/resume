"use client";
import { motion } from "framer-motion";

const contacts = [
    {
        platform: "Facebook",
        handle: "sir.phph.nxy.sa",
        href: "https://www.facebook.com/sir.phph.nxy.sa/",
        color: "#5B9CF6",
        bg: "rgba(91,156,246,0.07)",
        border: "rgba(91,156,246,0.18)",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
        ),
    },
    {
        platform: "Instagram",
        handle: "@kong.siraphop",
        href: "https://www.instagram.com/kong.siraphop/",
        color: "#F472B6",
        bg: "rgba(244,114,182,0.07)",
        border: "rgba(244,114,182,0.18)",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
        ),
    },
    {
        platform: "LINE",
        handle: "T--Un6rRr4",
        href: "https://line.me/ti/p/T--Un6rRr4",
        color: "#34D399",
        bg: "rgba(52,211,153,0.07)",
        border: "rgba(52,211,153,0.18)",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
            </svg>
        ),
    },
    {
        platform: "GitHub",
        handle: "siraphop9",
        href: "https://github.com/siraphop9",
        color: "rgba(210,220,255,0.85)",
        bg: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.12)",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
    },
];

const accentStyle = {
    backgroundImage: "linear-gradient(135deg, #4F8EF7 0%, #7C5FF5 60%, #38BDF8 100%)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
};

export default function ContactPage() {
    return (
        <div className="max-w-2xl mx-auto px-6 py-24">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-16"
            >
                <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
                    style={{
                        border: "1px solid rgba(79,142,247,0.2)",
                        background: "rgba(79,142,247,0.07)",
                    }}
                >
                    <span className="text-sm font-medium" style={{ color: "#7C9EF9" }}>Get in touch</span>
                </div>
                <h1
                    className="text-5xl font-bold tracking-tight mb-4"
                    style={{ color: "rgba(230,235,255,0.95)" }}
                >
                    ติดต่อ
                </h1>
                <p className="text-base leading-relaxed" style={{ color: "rgba(180,195,240,0.5)" }}>
                    อยากคุยเรื่องโปรเจกต์ งาน หรือแค่ทักทายก็ได้เลยครับ 👋
                    <br />
                    <span style={{ color: "rgba(180,195,240,0.3)" }}>ตอบเร็วสุดทาง Facebook ครับ</span>
                </p>
            </motion.div>

            {/* Social cards */}
            <div className="flex flex-col gap-3">
                {contacts.map((c, i) => (
                    <motion.a
                        key={c.platform}
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07, duration: 0.38 }}
                        className="group flex items-center gap-5 rounded-2xl px-6 py-5 transition-all duration-250 hover:-translate-y-0.5"
                        style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.07)",
                            backdropFilter: "blur(16px)",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = c.bg;
                            (e.currentTarget as HTMLAnchorElement).style.borderColor = c.border;
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)";
                            (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.07)";
                        }}
                    >
                        {/* Icon */}
                        <div
                            className="flex items-center justify-center w-11 h-11 rounded-xl shrink-0"
                            style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}
                        >
                            {c.icon}
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                            <p
                                className="text-xs uppercase tracking-widest font-medium mb-0.5"
                                style={{ color: "rgba(180,195,240,0.3)" }}
                            >
                                {c.platform}
                            </p>
                            <p className="text-base font-semibold truncate" style={{ color: "rgba(220,228,255,0.88)" }}>
                                {c.handle}
                            </p>
                        </div>

                        {/* Arrow */}
                        <svg
                            className="w-4 h-4 opacity-20 group-hover:opacity-80 group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                            style={{ color: c.color }}
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                        </svg>
                    </motion.a>
                ))}
            </div>

            {/* Bottom note */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mt-14 text-center"
            >
                <p className="text-sm" style={{ color: "rgba(180,195,240,0.28)" }}>
                    หรือ email:{" "}
                    <span style={accentStyle} className="font-medium">
                        siraphop.n@kkumail.com
                    </span>
                </p>
            </motion.div>
        </div>
    );
}
