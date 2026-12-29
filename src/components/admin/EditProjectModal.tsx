"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Pencil, Tag, Loader2 } from "lucide-react";
import ImageUploader from "./ImageUploader";
import type { Project } from "@/types/project";

interface Props {
    project: Project;
    onClose: () => void;
    onSuccess: () => void;
}

export default function EditProjectModal({ project, onClose, onSuccess }: Props) {
    const [title, setTitle] = useState(project.title);
    const [description, setDescription] = useState(project.description);
    const [coverImage, setCoverImage] = useState(project.coverImage);
    const [gallery, setGallery] = useState<string[]>(project.gallery ?? []);
    const [techInput, setTechInput] = useState("");
    const [techStack, setTechStack] = useState<string[]>(project.techStack ?? []);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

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
            const res = await fetch(`/api/projects/${project._id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, description, coverImage, gallery, techStack }),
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
        background: "rgba(23,50,77,0.04)",
        border: "1px solid rgba(23,50,77,0.18)",
        color: "#17324d",
        borderRadius: "12px",
    };

    const labelStyle = {
        color: "#47617a",
        fontSize: "0.75rem",
        fontWeight: 600,
        textTransform: "uppercase" as const,
        letterSpacing: "0.08em",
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
                className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl"
                style={{
                    background: "#ffffff",
                    border: "1px solid rgba(23,50,77,0.18)",
                    boxShadow: "0 24px 60px -12px rgba(0,0,0,0.6)",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div
                    className="sticky top-0 flex items-center justify-between px-6 py-4 rounded-t-2xl z-10"
                    style={{ background: "#ffffff", borderBottom: "1px solid rgba(23,50,77,0.18)" }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="flex items-center justify-center w-8 h-8 rounded-lg"
                            style={{ background: "rgba(23,50,77,0.12)", border: "1px solid rgba(23,50,77,0.2)" }}
                        >
                            <Pencil className="w-3.5 h-3.5" style={{ color: "#17324d" }} />
                        </div>
                        <span className="font-semibold" style={{ color: "#17324d" }}>
                            แก้ไขโปรเจกต์
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 transition-colors"
                        style={{ color: "#47617a" }}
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
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full h-11 px-4 text-sm outline-none transition-all duration-200"
                            style={inputStyle}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(31,102,153,0.4)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(23,50,77,0.18)")}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label style={labelStyle}>คำอธิบาย *</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            className="w-full px-4 py-3 text-sm outline-none transition-all duration-200 resize-none"
                            style={{ ...inputStyle, lineHeight: "1.6" }}
                            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(31,102,153,0.4)")}
                            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(23,50,77,0.18)")}
                            required
                        />
                    </div>

                    {/* Cover Image */}
                    <ImageUploader
                        value={coverImage}
                        onUploaded={(url) => setCoverImage(url)}
                        label="Cover Image *"
                    />

                    {/* Gallery */}
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest font-semibold" style={{ color: "#47617a" }}>
                            Gallery (เพิ่มรูปได้หลายรูป)
                        </label>
                        <ImageUploader
                            onUploaded={(url) => {
                                if (url && !gallery.includes(url)) setGallery((g) => [...g, url]);
                            }}
                            label="อัปโหลดรูป Gallery"
                        />
                        {gallery.length > 0 && (
                            <div className="flex flex-col gap-1.5 mt-2">
                                {gallery.map((url, i) => (
                                    <div key={i}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
                                        style={{ background: "rgba(31,102,153,0.06)", border: "1px solid rgba(31,102,153,0.12)" }}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={url} alt="" className="w-10 h-7 object-cover rounded-md shrink-0" />
                                        <span className="truncate flex-1" style={{ color: "#17324d" }}>{url}</span>
                                        <button type="button" onClick={() => setGallery((g) => g.filter((_, idx) => idx !== i))}
                                            style={{ color: "#b91c1c" }}
                                        ><X className="w-3.5 h-3.5" /></button>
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
                                placeholder="เช่น Next.js"
                                className="flex-1 h-10 px-4 text-sm outline-none transition-all duration-200"
                                style={inputStyle}
                                onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(31,102,153,0.4)")}
                                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(23,50,77,0.18)")}
                            />
                            <button type="button" onClick={addTech}
                                className="h-10 px-4 rounded-xl text-sm font-medium"
                                style={{ background: "rgba(31,102,153,0.1)", border: "1px solid rgba(31,102,153,0.2)", color: "#1f6699" }}
                            >Add</button>
                        </div>
                        {techStack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {techStack.map((t) => (
                                    <span key={t}
                                        className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg font-medium"
                                        style={{ background: "rgba(31,102,153,0.08)", border: "1px solid rgba(31,102,153,0.18)", color: "#1f6699" }}
                                    >
                                        {t}
                                        <button type="button"
                                            onClick={() => setTechStack((s) => s.filter((x) => x !== t))}
                                            style={{ color: "#b91c1c" }}
                                        ><X className="w-3 h-3" /></button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {error && <p className="text-sm" style={{ color: "#b91c1c" }}>{error}</p>}

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose}
                            className="flex-1 h-11 rounded-xl text-sm font-medium transition-all duration-150"
                            style={{ background: "rgba(23,50,77,0.04)", border: "1px solid rgba(23,50,77,0.18)", color: "#47617a" }}
                        >ยกเลิก</button>
                        <button type="submit"
                            disabled={loading || !title || !description || !coverImage}
                            className="flex-1 h-11 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 hover:-translate-y-0.5"
                            style={{ background: "#d2452b", color: "#fff",  }}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "บันทึก"}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
