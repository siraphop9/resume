"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, KeyRound, Loader2, Eye, EyeOff, CheckCircle2 } from "lucide-react";

interface Props {
    onClose: () => void;
}

export default function ChangePasswordModal({ onClose }: Props) {
    const [newPassword, setNewPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (newPassword.length < 6) {
            setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
            return;
        }
        if (newPassword !== confirm) {
            setError("รหัสผ่านไม่ตรงกัน");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/admin/change-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newPassword }),
            });
            const data = await res.json();
            if (res.ok) {
                setSuccess(true);
                setTimeout(onClose, 1800);
            } else {
                setError(data.error ?? "เกิดข้อผิดพลาด");
            }
        } catch {
            setError("ไม่สามารถเชื่อมต่อ server ได้");
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        color: "rgba(230,235,255,0.9)",
        borderRadius: "12px",
    };

    return (
        <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(16px)" }}
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                className="w-full max-w-sm rounded-2xl"
                style={{
                    background: "#181c27",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 24px 60px -12px rgba(0,0,0,0.6)",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div
                    className="flex items-center justify-between px-6 py-4 rounded-t-2xl"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="flex items-center justify-center w-8 h-8 rounded-lg"
                            style={{ background: "rgba(124,95,245,0.12)", border: "1px solid rgba(124,95,245,0.2)" }}
                        >
                            <KeyRound className="w-4 h-4" style={{ color: "#A78BFA" }} />
                        </div>
                        <span className="font-semibold text-sm" style={{ color: "rgba(230,235,255,0.9)" }}>
                            เปลี่ยนรหัสผ่าน
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-white/5 transition-colors"
                        style={{ color: "rgba(180,195,240,0.4)" }}
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-6">
                    {success ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex flex-col items-center py-6 gap-3"
                        >
                            <CheckCircle2 className="w-10 h-10" style={{ color: "#34D399" }} />
                            <p className="text-sm font-medium" style={{ color: "rgba(230,235,255,0.8)" }}>
                                เปลี่ยนรหัสผ่านสำเร็จ!
                            </p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* New password */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: "rgba(180,195,240,0.4)" }}>
                                    รหัสผ่านใหม่
                                </label>
                                <div className="relative">
                                    <input
                                        type={showNew ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="อย่างน้อย 6 ตัวอักษร"
                                        className="w-full h-11 px-4 pr-10 text-sm outline-none transition-all duration-200"
                                        style={inputStyle}
                                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(124,95,245,0.4)")}
                                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                                        required
                                        autoFocus
                                    />
                                    <button type="button" onClick={() => setShowNew((s) => !s)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2"
                                        style={{ color: "rgba(180,195,240,0.3)" }}
                                    >
                                        {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm */}
                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: "rgba(180,195,240,0.4)" }}>
                                    ยืนยันรหัสผ่าน
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirm ? "text" : "password"}
                                        value={confirm}
                                        onChange={(e) => setConfirm(e.target.value)}
                                        placeholder="กรอกรหัสผ่านอีกครั้ง"
                                        className="w-full h-11 px-4 pr-10 text-sm outline-none transition-all duration-200"
                                        style={{
                                            ...inputStyle,
                                            borderColor: confirm && confirm !== newPassword
                                                ? "rgba(248,113,113,0.35)"
                                                : undefined,
                                        }}
                                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(124,95,245,0.4)")}
                                        onBlur={(e) => (e.currentTarget.style.borderColor = confirm && confirm !== newPassword ? "rgba(248,113,113,0.35)" : "rgba(255,255,255,0.08)")}
                                        required
                                    />
                                    <button type="button" onClick={() => setShowConfirm((s) => !s)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2"
                                        style={{ color: "rgba(180,195,240,0.3)" }}
                                    >
                                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <p className="text-xs" style={{ color: "#F87171" }}>{error}</p>
                            )}

                            {/* Actions */}
                            <div className="flex gap-3 pt-1">
                                <button type="button" onClick={onClose}
                                    className="flex-1 h-11 rounded-xl text-sm font-medium transition-all"
                                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(180,195,240,0.6)" }}
                                >
                                    ยกเลิก
                                </button>
                                <button type="submit"
                                    disabled={loading || !newPassword || !confirm}
                                    className="flex-1 h-11 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                                    style={{ background: "linear-gradient(135deg, #7C5FF5, #4F8EF7)", color: "#fff", boxShadow: "0 0 20px rgba(124,95,245,0.2)" }}
                                >
                                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "บันทึก"}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
