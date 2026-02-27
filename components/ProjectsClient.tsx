"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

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
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(16px)",
};

/** Normalize path — use .png (file exists), browser gets shown as-is */
function imgSrc(src: string): string {
    return src.replace(/\.webp$/i, ".png");
}

function ImageSlider({ images, title }: { images: string[]; title: string }) {
    const [current, setCurrent] = useState(0);

    const prev = useCallback(
        (e: React.MouseEvent) => {
            e.stopPropagation();
            setCurrent((c) => (c - 1 + images.length) % images.length);
        },
        [images.length]
    );

    const next = useCallback(
        (e: React.MouseEvent) => {
            e.stopPropagation();
            setCurrent((c) => (c + 1) % images.length);
        },
        [images.length]
    );

    return (
        <div className="relative overflow-hidden rounded-2xl select-none" style={{ aspectRatio: "16/9" }}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="absolute inset-0"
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

            {/* Gradient overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to right, rgba(0,0,0,0.35) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.35) 100%)",
                }}
            />

            {/* Arrows */}
            {images.length > 1 && (
                <>
                    <button
                        onClick={prev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200"
                        style={{
                            background: "rgba(0,0,0,0.45)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            color: "rgba(255,255,255,0.85)",
                        }}
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200"
                        style={{
                            background: "rgba(0,0,0,0.45)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            color: "rgba(255,255,255,0.85)",
                        }}
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </>
            )}

            {/* Dots */}
            {images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, i) => (
                        <button
                            key={i}
                            onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                            className="rounded-full transition-all duration-200"
                            style={{
                                width: i === current ? "20px" : "6px",
                                height: "6px",
                                background: i === current ? "#0090FF" : "rgba(255,255,255,0.4)",
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Counter */}
            <div
                className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                    background: "rgba(0,0,0,0.5)",
                    color: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(255,255,255,0.1)",
                }}
            >
                {current + 1} / {images.length}
            </div>
        </div>
    );
}

export default function ProjectsClient({ projects }: { projects: Project[] }) {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
            {/* Header */}
            <div className="mb-16">
                <div
                    className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4"
                    style={{ border: "1px solid rgba(0,144,255,0.25)", background: "rgba(0,144,255,0.1)" }}
                >
                    <span className="text-sm font-medium" style={{ color: "#0090FF" }}>Selected Work</span>
                </div>
                <h1 className="text-5xl font-bold tracking-tight" style={{ color: "rgba(255,255,255,0.95)" }}>
                    Projects
                </h1>
            </div>

            {/* Project list */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08, duration: 0.45 }}
                        className="group cursor-pointer transition-all duration-200"
                        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                        onClick={() => setSelectedProject(project)}
                    >
                        {/* Mobile: full-width image on top */}
                        <div className="block sm:hidden w-full h-48 overflow-hidden rounded-xl mt-6 mb-4" style={glassStyle}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={imgSrc(project.coverImage)}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                            />
                        </div>

                        <div className="flex items-start gap-4 sm:gap-6 pb-8 sm:py-8">
                            <span
                                className="text-xs mt-1.5 w-6 shrink-0 font-mono hidden sm:block"
                                style={{ color: "rgba(255,255,255,0.2)" }}
                            >
                                {project.index}
                            </span>

                            {/* Desktop: side thumbnail */}
                            <div
                                className="hidden sm:block w-28 h-20 shrink-0 overflow-hidden rounded-xl"
                                style={glassStyle}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={imgSrc(project.coverImage)}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-2">
                                    <h3
                                        className="text-lg sm:text-xl font-semibold"
                                        style={{ color: "rgba(255,255,255,0.9)" }}
                                    >
                                        {project.title}
                                    </h3>
                                    <ArrowUpRight
                                        className="w-4 h-4 shrink-0 ml-4 opacity-30 group-hover:opacity-100 transition-opacity"
                                        style={{ color: "#5EB1EF" }}
                                    />
                                </div>
                                <p className="text-sm mb-4 line-clamp-2" style={{ color: "rgba(255,255,255,0.4)" }}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs px-2.5 py-1 rounded-lg font-medium"
                                            style={{
                                                background: "rgba(0,144,255,0.08)",
                                                border: "1px solid rgba(0,144,255,0.18)",
                                                color: "#5EB1EF",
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
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(14px)" }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 24, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
                            style={{
                                background: "#141414",
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 24px 48px -12px rgba(0,0,0,0.7)",
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header */}
                            <div
                                className="sticky top-0 px-6 sm:px-8 py-5 flex items-center justify-between z-10 rounded-t-2xl"
                                style={{ background: "#141414", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                            >
                                <span className="text-xs font-medium uppercase tracking-widest" style={{ color: "#0090FF" }}>
                                    Project Detail
                                </span>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="flex items-center justify-center w-8 h-8 rounded-full"
                                    style={{ color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)" }}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="px-6 sm:px-8 py-8">
                                {/* Slider */}
                                <div className="mb-8">
                                    <ImageSlider images={selectedProject.gallery} title={selectedProject.title} />
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3" style={{ color: "rgba(255,255,255,0.95)" }}>
                                    {selectedProject.title}
                                </h2>
                                <p className="text-sm mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                                    {selectedProject.description}
                                </p>

                                <div>
                                    <p className="text-xs uppercase tracking-widest mb-3 font-medium" style={{ color: "rgba(255,255,255,0.3)" }}>
                                        Technologies
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="text-sm px-3 py-1.5 rounded-xl font-medium"
                                                style={{
                                                    background: "rgba(0,144,255,0.08)",
                                                    border: "1px solid rgba(0,144,255,0.2)",
                                                    color: "#5EB1EF",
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
