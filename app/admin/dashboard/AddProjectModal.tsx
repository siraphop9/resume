"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Image as ImageIcon, Tag, Loader2, Trash2 } from "lucide-react";

interface Props {
    onClose: () => void;
    onSuccess: () => void;
}

export default function AddProjectModal({ onClose, onSuccess }: Props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [galleryInput, setGalleryInput] = useState("");
    const [gallery, setGallery] = useState<string[]>([]);
    const [techInput, setTechInput] = useState("");
    const [techStack, setTechStack] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const firstRef = useRef<HTMLInputElement>(null);
    useEffect(() => { firstRef.current?.focus(); }, []);

    const addGallery = () => {
        const url = galleryInput.trim();
        if (url && !gallery.includes(url)) setGallery((g) => [...g, url]);
        setGalleryInput("");
    };

    const addTech = () => {
        const t = techInput.trim();
        if (t && !techStack.includes(t)) setTechStack((s) => [...s, t]);
        setTechInput("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const payload = {
                title,
                description,
                coverImage,
                gallery: gallery.length > 0 ? gallery : [coverImage],
                techStack,
            };
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (res.ok) {
                onSuccess();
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

    const labelStyle = { color: "rgba(180,195,240,0.5)", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.08em" };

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
                className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
                style={{
                    background: "#181c27",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 24px 60px -12px rgba(0,0,0,0.6)",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div
                    className="sticky top-0 flex items-center justify-between px-6 py-4 rounded-t-2xl z-10"
                    style={{ background: "#181c27", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="flex items-center justify-center w-8 h-8 rounded-lg"
                            style={{ background: "rgba(79,142,247,0.12)", border: "1px solid rgba(79,142,247,0.2)" }}
                        >
                            <Plus className="w-4 h-4" style={{ color: "#7C9EF9" }} />
                        </div>
                        <span className="font-semibold" style={{ color: "rgba(230,235,255,0.9)" }}>
                            เพิ่มโปรเจกต์ใหม่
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="px-6 py-6 space-y-5">
                    {/* Title */}
                    <div className="space-y-2">
                        <label style={labelStyle}>ชื่อโปรเจกต์ *</label>
                        <input
                            ref={firstRef}
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="เช่น Portfolio Website"
                            className="w-full h-11 px-4 text-sm outline-none transition-all duration-200"
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label style={labelStyle}>คำอธิบาย *</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="อธิบายโปรเจกต์สั้นๆ..."
                            rows={3}
                            className="w-full px-4 py-3 text-sm outline-none transition-all duration-200 resize-none"
                            style={{ ...inputStyle, lineHeight: "1.6" }}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                            required
                        />
                    </div>

                    {/* Cover Image */}
                    <div className="space-y-2">
                        <label style={labelStyle} className="flex items-center gap-1.5">
                            <ImageIcon className="w-3 h-3" /> Cover Image URL *
                        </label>
                        <input
                            value={coverImage}
                            onChange={(e) => setCoverImage(e.target.value)}
                            placeholder="https://... หรือ /images/project.png"
                            className="w-full h-11 px-4 text-sm outline-none transition-all duration-200"
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                            required
                        />
                    </div>

                    {/* Gallery */}
                    <div className="space-y-2">
                        <label style={labelStyle}>Gallery URLs (optional)</label>
                        <div className="flex gap-2">
                            <input
                                value={galleryInput}
                                onChange={(e) => setGalleryInput(e.target.value)}
                                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addGallery(); } }}
                                placeholder="URL รูปภาพ แล้วกด Enter หรือ Add"
                                className="flex-1 h-10 px-4 text-sm outline-none transition-all duration-200"
                                style={inputStyle}
                                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)")}
                                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                            />
                            <button
                                type="button"
                                onClick={addGallery}
                                className="h-10 px-4 rounded-xl text-sm font-medium transition-all duration-150"
                                style={{ background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.2)", color: "#7C9EF9" }}
                            >
                                Add
                            </button>
                        </div>
                        {gallery.length > 0 && (
                            <div className="flex flex-col gap-1.5">
                                {gallery.map((url, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs"
                                        style={{ background: "rgba(79,142,247,0.06)", border: "1px solid rgba(79,142,247,0.12)" }}
                                    >
                                        <span className="truncate flex-1" style={{ color: "rgba(180,200,255,0.7)" }}>{url}</span>
                                        <button
                                            type="button"
                                            onClick={() => setGallery((g) => g.filter((_, idx) => idx !== i))}
                                            style={{ color: "rgba(248,113,113,0.6)" }}
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Tech Stack */}
                    <div className="space-y-2">
                        <label style={labelStyle} className="flex items-center gap-1.5">
                            <Tag className="w-3 h-3" /> Tech Stack
                        </label>
                        <div className="flex gap-2">
                            <input
                                value={techInput}
                                onChange={(e) => setTechInput(e.target.value)}
                                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(); } }}
                                placeholder="เช่น Next.js แล้วกด Enter"
                                className="flex-1 h-10 px-4 text-sm outline-none transition-all duration-200"
                                style={inputStyle}
                                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(79,142,247,0.4)")}
                                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
                            />
                            <button
                                type="button"
                                onClick={addTech}
                                className="h-10 px-4 rounded-xl text-sm font-medium transition-all duration-150"
                                style={{ background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.2)", color: "#7C9EF9" }}
                            >
                                Add
                            </button>
                        </div>
                        {techStack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {techStack.map((t) => (
                                    <span
                                        key={t}
                                        className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg font-medium"
                                        style={{ background: "rgba(79,142,247,0.08)", border: "1px solid rgba(79,142,247,0.18)", color: "#7C9EF9" }}
                                    >
                                        {t}
                                        <button
                                            type="button"
                                            onClick={() => setTechStack((s) => s.filter((x) => x !== t))}
                                            style={{ color: "rgba(248,113,113,0.7)" }}
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-sm" style={{ color: "#F87171" }}>{error}</p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 h-11 rounded-xl text-sm font-medium transition-all duration-150"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(180,195,240,0.6)" }}
                        >
                            ยกเลิก
                        </button>
                        <button
                            type="submit"
                            disabled={loading || !title || !description || !coverImage}
                            className="flex-1 h-11 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                            style={{
                                background: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                                color: "#fff",
                                boxShadow: "0 0 20px rgba(79,142,247,0.25)",
                            }}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "บันทึก"}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
