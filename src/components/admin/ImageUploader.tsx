"use client";
import { useState, useRef, useCallback } from "react";
import { Upload, X, Loader2, ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
    /** URL ปัจจุบัน (ถ้ามี) */
    value?: string;
    /** เรียกเมื่อ upload สำเร็จ */
    onUploaded: (url: string) => void;
    label?: string;
}

export default function ImageUploader({ value, onUploaded, label = "อัปโหลดรูปภาพ" }: Props) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");
    const [preview, setPreview] = useState(value ?? "");
    const [dragging, setDragging] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const upload = useCallback(async (file: File) => {
        if (!file.type.startsWith("image/")) {
            setError("รองรับเฉพาะไฟล์รูปภาพเท่านั้น");
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setError("ไฟล์ต้องไม่เกิน 5MB");
            return;
        }

        setError("");
        setUploading(true);

        // Show local preview ทันที
        const localUrl = URL.createObjectURL(file);
        setPreview(localUrl);

        try {
            const form = new FormData();
            form.append("file", file);

            const res = await fetch("/api/admin/upload", {
                method: "POST",
                body: form,
            });
            const data = await res.json();

            if (res.ok) {
                setPreview(data.url);
                onUploaded(data.url);
                URL.revokeObjectURL(localUrl);
            } else {
                setError(data.error ?? "Upload ล้มเหลว");
                setPreview(value ?? "");
            }
        } catch {
            setError("ไม่สามารถเชื่อมต่อ server ได้");
            setPreview(value ?? "");
        } finally {
            setUploading(false);
        }
    }, [onUploaded, value]);

    const handleFile = (file: File | null | undefined) => {
        if (file) upload(file);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) upload(file);
    }, [upload]);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setDragging(true);
    };

    const handleDragLeave = () => setDragging(false);

    const clearImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setPreview("");
        onUploaded("");
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="space-y-2">
            <label
                className="text-xs uppercase tracking-widest font-semibold flex items-center gap-1.5"
                style={{ color: "#47617a" }}
            >
                <ImageIcon className="w-3 h-3" /> {label}
            </label>

            {/* Drop zone */}
            <div
                className="relative rounded-xl overflow-hidden cursor-pointer transition-all duration-200"
                style={{
                    border: dragging
                        ? "2px dashed rgba(31,102,153,0.6)"
                        : "2px dashed rgba(23,50,77,0.04)",
                    background: dragging
                        ? "rgba(31,102,153,0.06)"
                        : "rgba(23,50,77,0.04)",
                    minHeight: preview ? "auto" : "120px",
                }}
                onClick={() => inputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                />

                <AnimatePresence mode="wait">
                    {preview ? (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="relative group"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full object-cover rounded-xl"
                                style={{ maxHeight: "200px", objectFit: "cover" }}
                            />
                            {/* Overlay on hover */}
                            <div
                                className="absolute inset-0 rounded-xl flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                style={{ background: "rgba(255,255,255,0.88)" }}
                            >
                                {uploading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" style={{ color: "#1f6699" }} />
                                ) : (
                                    <>
                                        <span className="text-xs font-medium" style={{ color: "#17324d" }}>
                                            คลิกเพื่อเปลี่ยนรูป
                                        </span>
                                        <button
                                            type="button"
                                            onClick={clearImage}
                                            className="flex items-center justify-center w-7 h-7 rounded-full"
                                            style={{ background: "rgba(248,113,113,0.15)", border: "1px solid rgba(248,113,113,0.3)", color: "#b91c1c" }}
                                        >
                                            <X className="w-3.5 h-3.5" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center gap-2 py-8"
                        >
                            {uploading ? (
                                <Loader2 className="w-6 h-6 animate-spin" style={{ color: "#1f6699" }} />
                            ) : (
                                <>
                                    <Upload className="w-6 h-6" style={{ color: "#47617a" }} />
                                    <p className="text-xs text-center" style={{ color: "#47617a" }}>
                                        ลาก & วางรูป หรือ <span style={{ color: "#1f6699" }}>คลิกเลือก</span>
                                    </p>
                                    <p className="text-xs" style={{ color: "#47617a" }}>
                                        PNG, JPG, WEBP — สูงสุด 5MB
                                    </p>
                                </>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Error */}
            {error && (
                <p className="text-xs" style={{ color: "#b91c1c" }}>{error}</p>
            )}
        </div>
    );
}
