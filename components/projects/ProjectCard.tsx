"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { HiExternalLink } from "react-icons/hi"
import { FiArrowRight, FiX, FiChevronLeft, FiChevronRight, FiExternalLink } from "react-icons/fi"
import type { Project } from "./projects-data"

interface ProjectCardProps {
  project: Project
  index: number
}

const categoryColors: Record<string, string> = {
  "Web Development":  "bg-blue-50 text-blue-600 border-blue-100",
  "Travel & Tourism": "bg-emerald-50 text-emerald-600 border-emerald-100",
  "CRM":              "bg-indigo-50 text-indigo-600 border-indigo-100",
  "Education":        "bg-orange-50 text-orange-600 border-orange-100",
  "Travel & Blog":    "bg-emerald-50 text-emerald-600 border-emerald-100",
  "E-commerce":       "bg-blue-50 text-blue-600 border-blue-100",
  "Enterprise":       "bg-indigo-50 text-indigo-600 border-indigo-100",
  "Social Impact":    "bg-amber-50 text-amber-600 border-amber-100",
  "AI / ML":          "bg-purple-50 text-purple-600 border-purple-100",
}

function isImageUrl(src: string): boolean {
  return src.startsWith("/") || src.startsWith("http://") || src.startsWith("https://")
}

/* ── Modal ──────────────────────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = project.detail.gallery.filter(isImageUrl)
  const [imgIdx, setImgIdx] = useState(0)

  const prev = useCallback(() => setImgIdx((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setImgIdx((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose, prev, next])

  const { name, shortDesc, category, tags, status, liveUrl, accentColor } = project
  const catColor = categoryColors[category] ?? "bg-gray-100 text-gray-600 border-gray-200"

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-6"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

        {/* Modal panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="relative bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>

          {/* ── Image carousel ── */}
          {images.length > 0 && (
            <div className="relative w-full bg-gray-950 rounded-t-2xl overflow-hidden" style={{ minHeight: 260 }}>
              <div className="relative w-full flex items-center justify-center" style={{ minHeight: 260, maxHeight: "56vh" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={imgIdx}
                  src={images[imgIdx]}
                  alt={`${name} screenshot ${imgIdx + 1}`}
                  className="max-w-full max-h-[56vh] w-auto h-auto object-contain select-none"
                  style={{ display: "block", margin: "0 auto" }}
                />
              </div>

              {/* Prev / Next */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
                    aria-label="Previous image"
                  >
                    <FiChevronLeft size={18} />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 shadow-md flex items-center justify-center text-gray-700 hover:bg-white transition-colors"
                    aria-label="Next image"
                  >
                    <FiChevronRight size={18} />
                  </button>

                  {/* Dot indicators */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setImgIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>

                  {/* Counter */}
                  <div className="absolute top-3 left-3 z-20 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {imgIdx + 1} / {images.length}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── Content ── */}
          <div className="p-6 sm:p-8">
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${catColor}`}>
                    {category}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${status === "Completed" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status === "Completed" ? "bg-green-500" : "bg-amber-500 animate-pulse"}`} />
                    {status}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-gray-900">{name}</h3>
              </div>
              {liveUrl && liveUrl !== "#" && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold btn-gradient shadow-md hover:shadow-lg transition-shadow"
                >
                  Live Site <FiExternalLink size={13} />
                </a>
              )}
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-5">{shortDesc}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gray-50 border"
                  style={{ borderColor: `${accentColor}30`, color: accentColor }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Features */}
            <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide">Key Features</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {project.detail.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accentColor }} />
                  {f}
                </li>
              ))}
            </ul>

            {/* Footer link */}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
              <Link
                href={`/projects/${project.id}`}
                onClick={onClose}
                className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors group/link"
              >
                Full Case Study
                <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" size={15} />
              </Link>
              <span className="text-xs text-gray-400">Press Esc to close</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── Card ───────────────────────────────────────────────── */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const { name, shortDesc, category, tags, status, image, accentColor, liveUrl } = project
  const catColor = categoryColors[category] ?? "bg-gray-100 text-gray-600 border-gray-200"
  const useImg   = isImageUrl(image)

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
        className="group glass-card rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
      >
        {/* ── 16:9 Image — click opens modal ── */}
        <div
          className="relative w-full overflow-hidden cursor-pointer"
          style={{ aspectRatio: "16/9" }}
          onClick={() => setModalOpen(true)}
        >
          {useImg ? (
            <Image
              src={image}
              alt={`${name} screenshot`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div
              className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
              style={{ background: image }}
            >
              <div
                className="absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/60 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
                  Screenshot coming soon
                </span>
              </div>
            </div>
          )}

          {/* Status badge */}
          <div className="absolute top-3 right-3 z-10">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${status === "Completed" ? "bg-green-500/90 text-white" : "bg-amber-400/90 text-white"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${status === "Completed" ? "bg-white" : "bg-white animate-pulse"}`} />
              {status}
            </span>
          </div>

          {/* Category badge */}
          <div className="absolute bottom-3 left-3 z-10">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${catColor} backdrop-blur-sm shadow-sm`}>
              {category}
            </span>
          </div>

          {/* Click-to-preview hint */}
          <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
              Click to preview
            </span>
          </div>

          {/* Shine sweep */}
          <div className="absolute inset-0 z-10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none" />
        </div>

        {/* ── Card body ── */}
        <div className="flex flex-col flex-1 p-5 sm:p-6">
          <h3
            className="font-black text-gray-900 text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors cursor-pointer"
            onClick={() => setModalOpen(true)}
          >
            {name}
          </h3>

          <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{shortDesc}</p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-gray-50 border"
                style={{ borderColor: `${accentColor}30`, color: accentColor }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA row */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-blue-600 group/link transition-colors"
            >
              Quick Preview
              <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" size={15} />
            </button>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold btn-gradient shadow-md hover:shadow-lg transition-shadow"
            >
              Visit Website <HiExternalLink size={13} />
            </a>
          </div>
        </div>
      </motion.article>

      {/* Modal — rendered outside article to avoid stacking context issues */}
      {modalOpen && <ProjectModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  )
}
