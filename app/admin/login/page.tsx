"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [checking, setChecking] = useState(true);
    const [error, setError] = useState("");

    // Already logged in? redirect
    useEffect(() => {
        fetch("/api/admin/check")
            .then((r) => r.json())
            .then((d) => {
                if (d.ok) router.replace("/admin/dashboard");
                else setChecking(false);
            })
            .catch(() => setChecking(false));
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (res.ok) {
                window.location.href = "/admin/dashboard";
            } else {
                setError(data.error ?? "เกิดข้อผิดพลาด");
            }
        } catch {
            setError("ไม่สามารถเชื่อมต่อ server ได้");
        } finally {
            setLoading(false);
        }
    };

    if (checking) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: "#0f1117" }}>
                <Loader2 className="w-6 h-6 animate-spin" style={{ color: "#4F8EF7" }} />
            </div>
        );
    }

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4"
            style={{ background: "#0f1117" }}
        >
            {/* Ambient glow */}
            <div
                className="pointer-events-none fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full"
                style={{
                    background: "radial-gradient(ellipse, rgba(79,142,247,0.1) 0%, transparent 65%)",
                    filter: "blur(40px)",
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="relative w-full max-w-sm"
            >
                {/* Card */}
                <div
                    className="rounded-2xl p-8"
                    style={{
                        background: "#181c27",
                        border: "1px solid rgba(255,255,255,0.07)",
                        boxShadow: "0 24px 60px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
                    }}
                >
                    {/* Icon */}
                    <div className="flex justify-center mb-6">
                        <div
                            className="flex items-center justify-center w-14 h-14 rounded-2xl"
                            style={{
                                background: "linear-gradient(135deg, rgba(79,142,247,0.15), rgba(124,95,245,0.1))",
                                border: "1px solid rgba(79,142,247,0.2)",
                            }}
                        >
                            <Lock className="w-6 h-6" style={{ color: "#7C9EF9" }} />
                        </div>
                    </div>

                    <h1
                        className="text-xl font-bold text-center mb-1"
                        style={{ color: "rgba(230,235,255,0.95)" }}
                    >
                        Admin Login
                    </h1>
                    <p
                        className="text-sm text-center mb-8"
                        style={{ color: "rgba(180,195,240,0.4)" }}
                    >
                        สำหรับผู้ดูแลระบบเท่านั้น
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email field */}
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="อีเมล (เช่น admin@gmail.com)"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-12 rounded-xl px-4 pl-11 text-sm outline-none transition-all duration-200"
                                style={{
                                    background: "rgba(255,255,255,0.04)",
                                    border: error
                                        ? "1px solid rgba(248,113,113,0.4)"
                                        : "1px solid rgba(255,255,255,0.08)",
                                    color: "rgba(230,235,255,0.9)",
                                }}
                                onFocus={(e) => {
                                    if (!error) e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)";
                                }}
                                onBlur={(e) => {
                                    if (!error) e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                }}
                                required
                                autoFocus
                            />
                            <Mail
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                                style={{ color: "rgba(180,195,240,0.35)" }}
                            />
                        </div>

                        {/* Password field */}
                        <div className="relative">
                            <input
                                type={show ? "text" : "password"}
                                placeholder="รหัสผ่าน"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-12 rounded-xl px-4 pl-11 pr-12 text-sm outline-none transition-all duration-200"
                                style={{
                                    background: "rgba(255,255,255,0.04)",
                                    border: error
                                        ? "1px solid rgba(248,113,113,0.4)"
                                        : "1px solid rgba(255,255,255,0.08)",
                                    color: "rgba(230,235,255,0.9)",
                                }}
                                onFocus={(e) => {
                                    if (!error) e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)";
                                }}
                                onBlur={(e) => {
                                    if (!error) e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                                }}
                                required
                            />
                            <Lock
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                                style={{ color: "rgba(180,195,240,0.35)" }}
                            />
                            <button
                                type="button"
                                onClick={() => setShow((s) => !s)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors duration-150"
                                style={{ color: "rgba(180,195,240,0.35)" }}
                            >
                                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Error */}
                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs px-1"
                                style={{ color: "#F87171" }}
                            >
                                {error}
                            </motion.p>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading || !email || !password}
                            className="w-full h-12 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                            style={{
                                background: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                                color: "#fff",
                                boxShadow: "0 0 24px rgba(79,142,247,0.25)",
                            }}
                        >
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                "เข้าสู่ระบบ"
                            )}
                        </button>
                    </form>
                </div>

                {/* Back to site */}
                <p className="text-center mt-5 text-xs" style={{ color: "rgba(180,195,240,0.3)" }}>
                    <a href="/" className="hover:underline" style={{ color: "rgba(180,195,240,0.5)" }}>
                        ← กลับหน้าหลัก
                    </a>
                </p>
            </motion.div>
        </div>
    );
}
