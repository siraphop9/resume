"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, LogOut, Trash2, Pencil, Loader2, RefreshCw, ExternalLink, KeyRound } from "lucide-react";
import AddProjectModal from "./AddProjectModal";
import ChangePasswordModal from "./ChangePasswordModal";
import EditProjectModal from "./EditProjectModal";

interface Project {
    _id: string;
    id: number;
    index: string;
    title: string;
    description: string;
    coverImage: string;
    gallery: string[];
    techStack: string[];
}

function imgSrc(src: string) {
    return src.replace(/\.webp$/i, ".png");
}

export default function AdminDashboard() {
    const router = useRouter();
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAdd, setShowAdd] = useState(false);
    const [editProject, setEditProject] = useState<Project | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [loggingOut, setLoggingOut] = useState(false);
    const [showChangePassword, setShowChangePassword] = useState(false);

    const loadProjects = useCallback(async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/projects");
            const data = await res.json();
            setProjects(Array.isArray(data) ? data : []);
        } catch {
            setProjects([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { loadProjects(); }, [loadProjects]);

    const handleLogout = async () => {
        setLoggingOut(true);
        await fetch("/api/admin/logout", { method: "POST" });
        router.replace("/admin/login");
    };

    const handleDelete = async (project: Project) => {
        if (!confirm(`ลบ "${project.title}" ใช่ไหม?`)) return;
        setDeletingId(project._id);
        try {
            await fetch(`/api/projects/${project._id}`, { method: "DELETE" });
            await loadProjects();
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="min-h-screen" style={{ background: "#0f1117" }}>
            {/* Ambient glow */}
            <div
                className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
                style={{
                    background: "radial-gradient(ellipse, rgba(79,142,247,0.08) 0%, transparent 65%)",
                    filter: "blur(40px)",
                }}
            />

            {/* Top bar */}
            <div
                className="sticky top-0 z-40"
                style={{
                    background: "rgba(15,17,23,0.85)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    backdropFilter: "blur(20px)",
                }}
            >
                <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div
                            className="text-sm font-bold"
                            style={{
                                backgroundImage: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Admin
                        </div>
                        <span style={{ color: "rgba(180,195,240,0.2)" }}>·</span>
                        <span className="text-sm" style={{ color: "rgba(180,195,240,0.45)" }}>
                            Dashboard
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/"
                            target="_blank"
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "rgba(180,195,240,0.5)", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
                        >
                            <ExternalLink className="w-3.5 h-3.5" /> ดูเว็บ
                        </a>
                        <button
                            onClick={() => setShowChangePassword(true)}
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "rgba(167,139,250,0.8)", background: "rgba(124,95,245,0.07)", border: "1px solid rgba(124,95,245,0.18)" }}
                        >
                            <KeyRound className="w-3.5 h-3.5" /> เปลี่ยนรหัส
                        </button>
                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "rgba(248,113,113,0.7)", background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.15)" }}
                        >
                            {loggingOut ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogOut className="w-3.5 h-3.5" />}
                            ออกจากระบบ
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="relative z-10 max-w-5xl mx-auto px-5 py-10">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold mb-1" style={{ color: "rgba(230,235,255,0.95)" }}>
                            จัดการผลงาน
                        </h1>
                        <p className="text-sm" style={{ color: "rgba(180,195,240,0.4)" }}>
                            {projects.length} โปรเจกต์ทั้งหมด
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={loadProjects}
                            disabled={loading}
                            className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-150"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(180,195,240,0.5)" }}
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                        </button>
                        <button
                            onClick={() => setShowAdd(true)}
                            className="flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                            style={{
                                background: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                                color: "#fff",
                                boxShadow: "0 0 20px rgba(79,142,247,0.25)",
                            }}
                        >
                            <Plus className="w-4 h-4" /> เพิ่มโปรเจกต์
                        </button>
                    </div>
                </div>

                {/* Project list */}
                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <Loader2 className="w-6 h-6 animate-spin" style={{ color: "#4F8EF7" }} />
                    </div>
                ) : projects.length === 0 ? (
                    <div
                        className="flex flex-col items-center justify-center py-24 rounded-2xl"
                        style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.07)" }}
                    >
                        <p className="text-sm mb-4" style={{ color: "rgba(180,195,240,0.35)" }}>ยังไม่มีโปรเจกต์</p>
                        <button
                            onClick={() => setShowAdd(true)}
                            className="flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-semibold"
                            style={{ background: "rgba(79,142,247,0.1)", border: "1px solid rgba(79,142,247,0.2)", color: "#7C9EF9" }}
                        >
                            <Plus className="w-4 h-4" /> เพิ่มโปรเจกต์แรก
                        </button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {projects.map((project, i) => (
                            <motion.div
                                key={project._id}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.04 }}
                                className="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-200"
                                style={{
                                    background: "rgba(255,255,255,0.025)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                }}
                            >
                                {/* Thumbnail */}
                                <div
                                    className="w-16 h-12 shrink-0 rounded-xl overflow-hidden"
                                    style={{ background: "rgba(255,255,255,0.05)" }}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={imgSrc(project.coverImage)}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                                    />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-mono" style={{ color: "rgba(180,195,240,0.25)" }}>
                                            #{project.index}
                                        </span>
                                        <h3 className="font-semibold truncate" style={{ color: "rgba(225,232,255,0.9)", fontSize: "0.9rem" }}>
                                            {project.title}
                                        </h3>
                                    </div>
                                    <p className="text-xs truncate mb-2" style={{ color: "rgba(180,195,240,0.4)" }}>
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1">
                                        {project.techStack.slice(0, 5).map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs px-2 py-0.5 rounded-lg"
                                                style={{ background: "rgba(79,142,247,0.07)", border: "1px solid rgba(79,142,247,0.14)", color: "#7C9EF9" }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                        {project.techStack.length > 5 && (
                                            <span className="text-xs px-2 py-0.5 rounded-lg" style={{ color: "rgba(180,195,240,0.3)" }}>
                                                +{project.techStack.length - 5}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        onClick={() => setEditProject(project)}
                                        className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150 hover:-translate-y-0.5"
                                        style={{ background: "rgba(79,142,247,0.08)", border: "1px solid rgba(79,142,247,0.16)", color: "#7C9EF9" }}
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project)}
                                        disabled={deletingId === project._id}
                                        className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-50"
                                        style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.16)", color: "#F87171" }}
                                    >
                                        {deletingId === project._id
                                            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            : <Trash2 className="w-3.5 h-3.5" />
                                        }
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modals */}
            <AnimatePresence>
                {showAdd && (
                    <AddProjectModal
                        onClose={() => setShowAdd(false)}
                        onSuccess={() => { setShowAdd(false); loadProjects(); }}
                    />
                )}
                {editProject && (
                    <EditProjectModal
                        project={editProject}
                        onClose={() => setEditProject(null)}
                        onSuccess={() => { setEditProject(null); loadProjects(); }}
                    />
                )}
                {showChangePassword && (
                    <ChangePasswordModal
                        onClose={() => setShowChangePassword(false)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
