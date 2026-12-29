"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, LogOut, Trash2, Pencil, Loader2, RefreshCw, ExternalLink, KeyRound } from "lucide-react";
import AddProjectModal from "@/components/admin/AddProjectModal";
import ChangePasswordModal from "@/components/admin/ChangePasswordModal";
import EditProjectModal from "@/components/admin/EditProjectModal";
import { projectImage } from "@/lib/image";
import type { Project } from "@/types/project";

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
        <div className="min-h-screen" style={{ background: "#eaf5fd" }}>

            {/* Top bar */}
            <div
                className="sticky top-0 z-40"
                style={{
                    background: "#cfe8fb",
                    borderBottom: "1px solid rgba(23,50,77,0.18)",
                    backdropFilter: "blur(20px)",
                }}
            >
                <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div
                            className="text-sm font-bold"
                            style={{ color: "#17324d" }}
                        >
                            Admin
                        </div>
                        <span style={{ color: "#47617a" }}>·</span>
                        <span className="text-sm" style={{ color: "#47617a" }}>
                            Dashboard
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/"
                            target="_blank"
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "#47617a", background: "rgba(23,50,77,0.04)", border: "1px solid rgba(23,50,77,0.18)" }}
                        >
                            <ExternalLink className="w-3.5 h-3.5" /> ดูเว็บ
                        </a>
                        <button
                            onClick={() => setShowChangePassword(true)}
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "#17324d", background: "rgba(23,50,77,0.07)", border: "1px solid rgba(23,50,77,0.18)" }}
                        >
                            <KeyRound className="w-3.5 h-3.5" /> เปลี่ยนรหัส
                        </button>
                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-all duration-150 hover:-translate-y-0.5"
                            style={{ color: "#b91c1c", background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.15)" }}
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
                        <h1 className="text-2xl font-bold mb-1" style={{ color: "#17324d" }}>
                            จัดการผลงาน
                        </h1>
                        <p className="text-sm" style={{ color: "#47617a" }}>
                            {projects.length} โปรเจกต์ทั้งหมด
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={loadProjects}
                            disabled={loading}
                            className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-150"
                            style={{ background: "rgba(23,50,77,0.04)", border: "1px solid rgba(23,50,77,0.18)", color: "#47617a" }}
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                        </button>
                        <button
                            onClick={() => setShowAdd(true)}
                            className="flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                            style={{
                                background: "#d2452b",
                                color: "#fff",
                                
                            }}
                        >
                            <Plus className="w-4 h-4" /> เพิ่มโปรเจกต์
                        </button>
                    </div>
                </div>

                {/* Project list */}
                {loading ? (
                    <div className="flex items-center justify-center py-24">
                        <Loader2 className="w-6 h-6 animate-spin" style={{ color: "#1f6699" }} />
                    </div>
                ) : projects.length === 0 ? (
                    <div
                        className="flex flex-col items-center justify-center py-24 rounded-2xl"
                        style={{ background: "rgba(23,50,77,0.04)", border: "1px dashed rgba(23,50,77,0.18)" }}
                    >
                        <p className="text-sm mb-4" style={{ color: "#47617a" }}>ยังไม่มีโปรเจกต์</p>
                        <button
                            onClick={() => setShowAdd(true)}
                            className="flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-semibold"
                            style={{ background: "rgba(31,102,153,0.1)", border: "1px solid rgba(31,102,153,0.2)", color: "#1f6699" }}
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
                                    background: "rgba(23,50,77,0.04)",
                                    border: "1px solid rgba(23,50,77,0.18)",
                                }}
                            >
                                {/* Thumbnail */}
                                <div
                                    className="w-16 h-12 shrink-0 rounded-xl overflow-hidden"
                                    style={{ background: "rgba(23,50,77,0.04)" }}
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={projectImage(project.coverImage, 200)}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.currentTarget.style.display = "none"; }}
                                    />
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-mono" style={{ color: "#47617a" }}>
                                            #{project.index}
                                        </span>
                                        <h3 className="font-semibold truncate" style={{ color: "#17324d", fontSize: "0.9rem" }}>
                                            {project.title}
                                        </h3>
                                    </div>
                                    <p className="text-xs truncate mb-2" style={{ color: "#47617a" }}>
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-1">
                                        {project.techStack.slice(0, 5).map((t) => (
                                            <span
                                                key={t}
                                                className="text-xs px-2 py-0.5 rounded-lg"
                                                style={{ background: "rgba(31,102,153,0.07)", border: "1px solid rgba(31,102,153,0.14)", color: "#1f6699" }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                        {project.techStack.length > 5 && (
                                            <span className="text-xs px-2 py-0.5 rounded-lg" style={{ color: "#47617a" }}>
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
                                        style={{ background: "rgba(31,102,153,0.08)", border: "1px solid rgba(31,102,153,0.16)", color: "#1f6699" }}
                                    >
                                        <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project)}
                                        disabled={deletingId === project._id}
                                        className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150 hover:-translate-y-0.5 disabled:opacity-50"
                                        style={{ background: "rgba(248,113,113,0.07)", border: "1px solid rgba(248,113,113,0.16)", color: "#b91c1c" }}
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
