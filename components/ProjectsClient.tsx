"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 5;

interface Project {
    _id?: string;
    id: number;
    index: string;
    title: string;
    description: string;
    coverImage: string;
    gallery: string[];
    techStack: string[];
}

const glassStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    backdropFilter: "blur(16px)",
};

/** Normalize path */
function imgSrc(src: string): string {
    return src.replace(/\.webp$/i, ".png");
}

function ImageSlider({ images, title }: { images: string[]; title: string }) {
    const [current, setCurrent] = useState(0);

    const paginate = (newDirection: number) => {
        setCurrent((c) => (c + newDirection + images.length) % images.length);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleDragEnd = (_: any, info: { offset: { x: number } }) => {
        if (info.offset.x < -50) paginate(1);
        else if (info.offset.x > 50) paginate(-1);
    };

    return (
        <div className="relative overflow-hidden rounded-xl select-none" style={{ aspectRatio: "16/9" }}>
            <AnimatePresence initial={false} mode="wait">
                <motion.div
                    key={current}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    onDragEnd={handleDragEnd}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imgSrc(images[current])}
                        alt={`${title} — ${current + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Arrows */}
            {images.length > 1 && (
                <>
                    <button
                        onClick={(e) => { e.stopPropagation(); paginate(-1); }}
                        className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full z-10 sm:w-8 sm:h-8"
                        style={{
                            background: "rgba(15,17,23,0.65)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "rgba(230,235,255,0.85)",
                        }}
                    >
                        <ChevronLeft className="w-6 h-6 sm:w-4 sm:h-4" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); paginate(1); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-12 h-12 rounded-full z-10 sm:w-8 sm:h-8"
                        style={{
                            background: "rgba(15,17,23,0.65)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "rgba(230,235,255,0.85)",
                        }}
                    >
                        <ChevronRight className="w-6 h-6 sm:w-4 sm:h-4" />
                    </button>
                </>
            )}

            {/* Dots */}
            {images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                            className="rounded-full transition-all duration-200"
                            style={{
                                width: i === current ? "24px" : "8px",
                                height: "8px",
                                background: i === current ? "#4F8EF7" : "rgba(255,255,255,0.4)",
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ProjectsClient({ projects }: { projects: Project[] }) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const listRef = useRef<HTMLDivElement>(null);

    const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
    const paginatedProjects = projects.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const goToPage = (page: number) => {
        setCurrentPage(page);
        // scroll ไปยังรายการ projects
        setTimeout(() => {
            listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="mb-10 sm:mb-16">
                <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
                    style={{
                        border: "1px solid rgba(79,142,247,0.2)",
                        background: "rgba(79,142,247,0.07)",
                    }}
                >
                    <span className="text-sm font-medium" style={{ color: "#7C9EF9" }}>Selected Work</span>
                </div>
                <div className="flex items-end justify-between">
                    <h1
                        className="text-4xl sm:text-5xl font-bold tracking-tight"
                        style={{ color: "rgba(230,235,255,0.95)" }}
                    >
                        Projects
                    </h1>
                    {totalPages > 1 && (
                        <span className="text-sm mb-1" style={{ color: "rgba(180,195,240,0.35)" }}>
                            {projects.length} โปรเจกต์
                        </span>
                    )}
                </div>
            </div>

            <div ref={listRef} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                >
                {paginatedProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.07, duration: 0.4 }}
                        className="group cursor-pointer transition-all duration-200"
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                        onClick={() => setSelectedProject(project)}
                    >
                        <div className="block sm:hidden w-full h-64 overflow-hidden rounded-xl mt-6 mb-4" style={glassStyle}>
                            <img
                                src={imgSrc(project.coverImage)}
                                alt={project.title}
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                        </div>

                        <div className="flex items-start gap-5 sm:gap-6 py-8">
                            <span
                                className="text-sm mt-1.5 w-6 shrink-0 font-mono hidden sm:block"
                                style={{ color: "rgba(180,195,240,0.2)" }}
                            >
                                {project.index}
                            </span>

                            <div
                                className="hidden sm:block w-32 h-24 shrink-0 overflow-hidden rounded-xl"
                                style={glassStyle}
                            >
                                <img
                                    src={imgSrc(project.coverImage)}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-3">
                                    <h3
                                        className="text-xl sm:text-2xl font-semibold group-hover:text-blue-300 transition-colors duration-200"
                                        style={{ color: "rgba(225,232,255,0.9)" }}
                                    >
                                        {project.title}
                                    </h3>
                                    <ArrowUpRight
                                        className="w-5 h-5 shrink-0 ml-4 opacity-30 group-hover:opacity-100 transition-opacity"
                                        style={{ color: "#7C9EF9" }}
                                    />
                                </div>
                                <p className="text-base sm:text-sm mb-5 leading-relaxed" style={{ color: "rgba(180,195,240,0.5)" }}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs px-3 py-1.5 rounded-lg font-medium"
                                            style={{
                                                background: "rgba(79,142,247,0.06)",
                                                border: "1px solid rgba(79,142,247,0.15)",
                                                color: "#7C9EF9",
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
                </motion.div>
                </AnimatePresence>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="mt-10 sm:mt-12 flex items-center justify-center gap-2 flex-wrap">
                    {/* Prev */}
                    <button
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:-translate-y-0.5 active:scale-95"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(200,215,255,0.7)",
                        }}
                    >
                        <ChevronLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">Prev</span>
                    </button>

                    {/* Page numbers */}
                    <div className="flex items-center gap-1.5">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                            const isActive = page === currentPage;
                            const isNearby = Math.abs(page - currentPage) <= 1;
                            const isEdge = page === 1 || page === totalPages;
                            if (!isNearby && !isEdge) {
                                // แสดง ellipsis
                                const isPrevEllipsis = page === currentPage - 2;
                                const isNextEllipsis = page === currentPage + 2;
                                if (isPrevEllipsis || isNextEllipsis) {
                                    return (
                                        <span key={page} className="w-9 h-10 flex items-center justify-center text-sm"
                                            style={{ color: "rgba(180,195,240,0.25)" }}
                                        >…</span>
                                    );
                                }
                                return null;
                            }
                            return (
                                <motion.button
                                    key={page}
                                    onClick={() => goToPage(page)}
                                    whileTap={{ scale: 0.92 }}
                                    className="w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                                    style={isActive ? {
                                        background: "linear-gradient(135deg, #4F8EF7, #7C5FF5)",
                                        color: "#fff",
                                        boxShadow: "0 0 16px rgba(79,142,247,0.3)",
                                    } : {
                                        background: "rgba(255,255,255,0.04)",
                                        border: "1px solid rgba(255,255,255,0.08)",
                                        color: "rgba(200,215,255,0.55)",
                                    }}
                                >
                                    {page}
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Next */}
                    <button
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="flex items-center gap-1.5 h-10 px-4 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:-translate-y-0.5 active:scale-95"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "rgba(200,215,255,0.7)",
                        }}
                    >
                        <span className="hidden sm:inline">Next</span>
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}

            <AnimatePresence>
                {selectedProject && (
                    <div
                        className="fixed inset-0 z-[100] flex sm:items-center justify-center p-0 sm:p-4"
                        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(24px)" }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.95 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="w-full h-full sm:h-auto sm:max-w-3xl sm:max-h-[90vh] overflow-y-auto rounded-none sm:rounded-2xl shadow-2xl"
                            style={{
                                background: "#181c27",
                                border: "0px solid rgba(255,255,255,0.08)",
                                borderTop: "1px solid rgba(255,255,255,0.08)",
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div
                                className="sticky top-0 px-6 py-5 flex items-center justify-between z-20"
                                style={{
                                    background: "rgba(24,28,39,0.9)",
                                    backdropFilter: "blur(12px)",
                                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                                }}
                            >
                                <span
                                    className="text-xs font-semibold uppercase tracking-widest"
                                    style={{ color: "#7C9EF9" }}
                                >
                                    Project Detail
                                </span>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-150 hover:bg-white/10"
                                    style={{ color: "rgba(255,255,255,0.8)" }}
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="px-6 py-8">
                                <div className="mb-8">
                                    <ImageSlider images={selectedProject.gallery} title={selectedProject.title} />
                                </div>

                                <h2
                                    className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
                                    style={{ color: "rgba(225,232,255,0.95)" }}
                                >
                                    {selectedProject.title}
                                </h2>
                                <p
                                    className="text-base mb-10 leading-relaxed"
                                    style={{ color: "rgba(180,195,240,0.6)" }}
                                >
                                    {selectedProject.description}
                                </p>

                                <div className="pb-12">
                                    <p
                                        className="text-xs uppercase tracking-widest mb-4 font-semibold"
                                        style={{ color: "rgba(180,195,240,0.3)" }}
                                    >
                                        Technologies
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-sm px-4 py-2 rounded-xl font-medium"
                                                style={{
                                                    background: "rgba(79,142,247,0.07)",
                                                    border: "1px solid rgba(79,142,247,0.18)",
                                                    color: "#7C9EF9",
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
