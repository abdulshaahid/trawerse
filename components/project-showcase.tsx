"use client"

import React, { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { GithubLogo as Github, ArrowSquareOut as ExternalLink, CaretDown } from "@phosphor-icons/react";
import { CrosshairMarker } from "@/components/ui/geometric"
import { VIEWPORT_CONFIG, SMOOTH_EASE, GPU_LAYER } from "@/lib/motion"

interface ProjectItem {
  id: string
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  videoUrl?: string
  imageUrl?: string
  logoUrl?: string
}

function ProjectVideo({ src }: { src: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  // 1. Viewport pre-loader: start loading when approaching within 150px
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: "150px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // 2. Playback controller: play only when visibly active in viewport, pause when offscreen
  useEffect(() => {
    if (!shouldLoad) return
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true

    const playVideo = () => {
      if (video && video.paused) {
        const promise = video.play()
        if (promise !== undefined) {
          promise.catch(() => {})
        }
      }
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") playVideo()
      else if (video) video.pause()
    }

    document.addEventListener("visibilitychange", handleVisibilityChange)

    let observer: IntersectionObserver | null = null
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              playVideo()
            } else if (video) {
              video.pause()
            }
          })
        },
        { threshold: 0.2 }
      )
      observer.observe(video)
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      if (observer) observer.disconnect()
    }
  }, [shouldLoad, src])

  const handleEnded = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {shouldLoad ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onEnded={handleEnded}
          className="w-full h-full object-cover scale-[1.05] pointer-events-none"
        />
      ) : (
        <div className="w-full h-full bg-zinc-950" />
      )}
    </div>
  )
}

const projects: ProjectItem[] = [
  {
    id: "trawerse-erp",
    title: "Trawerse ERP",
    description:
      "Operations platform for multi-business organisations: people, departments, CRM, sales, projects, tasks, timesheets, attendance, leave, approvals, automation, and reports, with role-based access control and MFA.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL", "Docker"],
    videoUrl: "/projvid/trawerse-erp.mp4",
    logoUrl: "/projlogo/trawerse.ico",
  },
  {
    id: "najeeb-kanthapuram",
    title: "Najeeb Kanthapuram — MLA Website",
    description:
      "Official profile site for the MLA of Perinthalmanna, with a citizen \"Report to the MLA\" form, a public events calendar, and a password-protected office dashboard for reports and events.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://najeebkanthapuram.com/",
    videoUrl: "/projvid/najeeb.mp4",
  },
  {
    id: "parayaam",
    title: "Parayaam — Online Therapy Platform",
    description:
      "Online counselling platform in Malayalam, Tamil, and English, with verified psychologists, therapist matching, session scheduling, and private video and audio sessions.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL", "LiveKit", "Docker"],
    liveUrl: "https://parayaam.com",
    videoUrl: "/projvid/parayaam.mp4",
    logoUrl: "/projlogo/parayaam.svg",
  },
  {
    id: "trawayl-user-platform",
    title: "Trawayl — User Platform",
    description:
      "Travel marketplace for discovering packages, events, and offers, with itinerary customization, instant booking, digital tickets, and QR-based ticket access.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://trawayl.com",
    videoUrl: "/projvid/trawayl_usr.mp4",
    logoUrl: "/projlogo/trawayl.png",
  },
  {
    id: "trawayl-agent-dashboard",
    title: "Trawayl — Agent Dashboard",
    description:
      "Provider platform for managing travel packages, events, offers, bookings, customers, tickets, and QR-based ticket verification.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    videoUrl: "/projvid/trawayl_agent.mp4",
    logoUrl: "/projlogo/trawayl.png",
  },
  {
    id: "trawayl-super-admin",
    title: "Trawayl — Super Admin",
    description:
      "Centralized administration platform for managing users, agents, packages, events, offers, bookings, payments, tickets, and marketplace operations.",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    videoUrl: "/projvid/trawayl_admin.mp4",
    logoUrl: "/projlogo/trawayl.png",
  },
  {
    id: "90s-cafe-pos",
    title: "90s Cafe — Restaurant POS",
    description:
      "Touch-first restaurant POS with GST billing, kitchen tickets, table and parcel orders, UPI/cash/card payments, stock, and reports in English and Malayalam. Billing keeps working offline and syncs when the internet returns.",
    tags: ["React", "Vite", "TypeScript", "Django", "PostgreSQL", "Docker"],
    videoUrl: "/projvid/90s-cafe-pos.mp4",
  },
  {
    id: "fyndbiz-global",
    title: "FyndBiz Global",
    description:
      "Corporate website for a diversified business group, presenting its five businesses across advertising, HR, education, and technology.",
    tags: ["Astro", "TypeScript"],
    liveUrl: "https://fyndbizglobal.com/",
    videoUrl: "/projvid/fyndbiz.mp4",
  },
  {
    id: "sync-pharma",
    title: "Sync Pharma — Pharmacy Billing",
    description:
      "Pharmacy billing and inventory software for fast counter billing, batch and expiry tracking, stock management, and GST invoices.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "abdul-shaahid",
    title: "Abdul Shaahid — Personal Portfolio",
    description:
      "Agentic AI powered personal portfolio",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Agentic AI"],
    liveUrl: "https://abdulshaahid.com",
    imageUrl: "/projvid/abdulshahid.webp",
    logoUrl: "/projlogo/abdulshahid_logo.webp",
  },
  {
    id: "deyno-technologies",
    title: "Deyno Technologies",
    description:
      "Multi-product SaaS ecosystem showcasing ERP solutions across industries.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
    liveUrl: "https://deynotech.com",
    videoUrl: "/projvid/deyno.mp4",
    logoUrl: "/projlogo/deyno.ico",
  },
  {
    id: "stain",
    title: "Stain — VS Code Productivity Extension",
    description:
      "Productivity extension for VS Code that keeps developers focused across large files by highlighting active scopes, edit history, and breadcrumbs.",
    tags: ["TypeScript", "VS Code API", "Node.js"],
    liveUrl:
      "https://marketplace.visualstudio.com/items?itemName=muhammedrashid.stain",
    imageUrl: "/projvid/stain.webp",
    logoUrl: "/assets/projects/stainicon.png",
  },
  {
    id: "kerala-startup-carnival",
    title: "Kerala Startup Carnival",
    description:
      "Startup event website featuring speakers, schedule, experience, and registration.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "GSAP"],
    liveUrl: "https://keralastartupcarnival.com/",
    videoUrl: "/projvid/ksc.mp4",
    logoUrl: "/projlogo/keralastartup.ico",
  },
  {
    id: "flotilla",
    title: "Flotilla",
    description:
      "Sustainability website focused on ESG solutions and business impact.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://www.flotillagroup.com/",
    videoUrl: "/projvid/flotilla.mp4",
    logoUrl: "/projlogo/flotilla.svg",
  },
  {
    id: "al-najwa",
    title: "Al Najwa",
    description:
      "Premium interior design website focused on projects and visual storytelling.",
    tags: ["React", "Tailwind CSS", "GSAP"],
    liveUrl: "https://www.alnajwagold.com/",
    videoUrl: "/projvid/alnajwa.mp4",
    logoUrl: "/projlogo/alnlogo.png",
  },
  {
    id: "daily-regrets",
    title: "Daily Regrets",
    description:
      "Minimal platform centered around regrets, reflections, and daily reminders.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://dailyregrets.com/",
    videoUrl: "/projvid/dailyregrets.mp4",
    logoUrl: "/projlogo/dailyregrets.ico",
  },
  {
    id: "cliper-click",
    title: "Cliper.click",
    description:
      "Cross-platform file and clipboard sharing platform for seamless device-to-device transfers.",
    tags: ["Django", "React", "Tailwind CSS", "PostgreSQL", "Docker"],
    liveUrl: "https://cliper.click/",
    videoUrl: "/projvid/cliper.click.mp4",
    logoUrl: "/projlogo/cliper.ico",
  },
  {
    id: "fortura-global-exim",
    title: "Fortura Global Exim",
    description:
      "Premium B2B landing page for a gym equipment importing and distribution company.",
    tags: ["Astro", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://forturaglobalexim.com/",
    videoUrl: "/projvid/fortura.mp4",
    logoUrl: "/projlogo/fortura.jpeg",
  },
  {
    id: "taj-al-safa",
    title: "Taj Al Safa",
    description:
      "Luxury real-estate website showcasing properties and developments.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://tajalsafa.com/",
    videoUrl: "/projvid/tajalsafa.mp4",
    logoUrl: "/projlogo/tajlogo.png",
  },
  {
    id: "receiptlog",
    title: "ReceiptLog",
    description:
      "AI-powered personal finance app for receipt scanning, expense tracking, and income management.",
    tags: ["React Native", "Expo", "TypeScript", "SQLite", "AI"],
    imageUrl: "/receiptlog-mockup.jpg",
    logoUrl: "/projlogo/receiptlog.svg",
  },
  {
    id: "tradeease",
    title: "TradeEase",
    description:
      "Modern stock and inventory management platform for tracking products, operations, and business analytics.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "/tradeease-mockup.jpg",
    logoUrl: "/projlogo/tradeease.svg",
  },
  {
    id: "trawerse",
    title: "Trawerse",
    description:
      "Digital studio website showcasing services, client projects, and capabilities.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "GSAP"],
    liveUrl: "https://trawerse.com/",
    videoUrl: "/projvid/trawerse.mp4",
    logoUrl: "/projlogo/trawerse.ico",
  },
]

const stackIcons: Record<string, string> = {
  React: "/skills/react.svg",
  "React Native": "/skills/react.svg",
  "Next.js": "/skills/nextjs.svg",
  "Tailwind CSS": "/skills/tailwind-css.svg",
  TypeScript: "/skills/typescript.svg",
  "Framer Motion": "/skills/framer.svg",
  GSAP: "/skills/gsap.svg",
  Astro: "/skills/astro.svg",
  Expo: "/skills/expo.svg",
  SQLite: "/skills/sqlite.svg",
  AI: "/skills/ai.svg",
  "Agentic AI": "/skills/ai.svg",
  Django: "/skills/django.svg",
  PostgreSQL: "/skills/postgresql.svg",
  Docker: "/skills/docker.svg",
  Vite: "/skills/vite.svg",
  "shadcn/ui": "/skills/shadcn-ui.svg",
  "VS Code API": "/skills/visual-studio-code.svg",
  "Node.js": "/skills/javascript.svg",
}

const INITIAL_VISIBLE = 8

export default function ProjectShowcase() {
  const [showAll, setShowAll] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_VISIBLE)
  const hiddenCount = projects.length - INITIAL_VISIBLE

  // A link straight to a hidden project (#project-<id>) should open the full list.
  useEffect(() => {
    const id = window.location.hash.replace(/^#project-/, "")
    if (id && projects.findIndex((p) => p.id === id) >= INITIAL_VISIBLE) setShowAll(true)
  }, [])

  const toggle = () => {
    if (!showAll) {
      setShowAll(true)
      return
    }
    // Collapsing removes thousands of pixels below the reader. Scroll up to the section first and only
    // collapse once there, so the content shrinks off-screen and the page never jumps.
    const section = sectionRef.current
    const lenis = window.__lenis
    if (!section) {
      setShowAll(false)
      return
    }
    const header = document.querySelector("header") as HTMLElement | null
    const offset = (header?.offsetHeight ?? 84) + 8
    if (lenis) {
      lenis.scrollTo(section, {
        offset: -offset,
        duration: 1,
        onComplete: () => {
          setShowAll(false)
          requestAnimationFrame(() => lenis.resize())
        },
      })
    } else {
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - offset })
      setShowAll(false)
    }
  }

  return (
    <section ref={sectionRef} id="work" className="relative w-full py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Previous Section Title & Description Design */}
        <div className="mb-10 space-y-2 text-center md:text-left">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold overflow-hidden"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.2,
            }}
          >
            <span className="bg-white/80 bg-clip-text text-transparent">
              Our{" "}
            </span>
            <span className="text-accent">Projects</span>
          </motion.h2>
          <motion.p
            className="text-white/70 text-sm sm:text-base md:text-xl max-w-2xl mx-auto md:mx-0 leading-relaxed"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.4,
            }}
          >
            Explore our portfolio of <strong className="font-semibold text-white/80">exceptional digital experiences</strong> and <strong className="font-semibold text-white/80">scalable products</strong>.
          </motion.p>
        </div>

        {/* Central Content Container with 1px border bounds (No special background color) */}
        <div
          className="border-t border-l border-r border-dashed border-zinc-800/90 relative"
          style={
            !showAll && hiddenCount > 0
              ? {
                  // "Read more" fade: the last row dissolves into the page background (wave pattern stays visible)
                  maskImage: "linear-gradient(to bottom, black calc(100% - 240px), transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black calc(100% - 240px), transparent)",
                }
              : undefined
          }
        >
          {/* Top Crosshairs */}
          <CrosshairMarker className="top-0 left-0" />
          <CrosshairMarker className="top-0 left-full" />
          <CrosshairMarker className="hidden xl:flex top-0 left-1/2" />

          {/* Grid: 1 Column on Mobile & Tablet, 2 Columns on Desktop (xl+) */}
          <div className="grid grid-cols-1 xl:grid-cols-2 relative">
          {visibleProjects.map((project, index) => {
            const isLeftCol = index % 2 === 0

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.42,
                  ease: SMOOTH_EASE,
                  delay: (index % 2) * 0.05,
                }}
                style={GPU_LAYER}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 sm:p-7 md:p-8 hover:bg-white/[0.015] transition-colors duration-150 border-b border-dashed border-zinc-800/90 scroll-mt-28 group ${
                  isLeftCol ? "xl:border-r border-dashed border-zinc-800/90" : ""
                }`}
              >
                {/* Crosshair Markers: Render top-left (hidden on xl for right column to avoid duplicate center marker) and top-right */}
                <CrosshairMarker
                  className={`top-0 left-0 ${!isLeftCol ? "xl:hidden" : ""}`}
                />
                <CrosshairMarker className="top-0 left-full" />

                {/* Left Side: 16:9 Video / Image Preview */}
                <div className="relative aspect-video w-full sm:w-[220px] md:w-[250px] lg:w-[280px] xl:w-[240px] shrink-0 overflow-hidden rounded-xl bg-zinc-950 shadow-lg shadow-black/60 group-hover:shadow-xl group-hover:shadow-black/80 transition-shadow">
                  {project.videoUrl ? (
                    <ProjectVideo src={project.videoUrl} />
                  ) : project.imageUrl ? (
                    <div className="relative w-full h-full">
                      <Image
                        src={project.imageUrl}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover object-center"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-zinc-900/60 text-zinc-500 font-mono text-xs">
                      Preview Coming Soon
                    </div>
                  )}
                </div>

                {/* Right Side: Project Details & Action Buttons */}
                <div className="flex-1 flex flex-col justify-between self-stretch min-w-0">
                  <div>
                    {/* Title with Bricolage Grotesque */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {project.logoUrl && (
                          <div className="w-6 h-6 sm:w-[26px] sm:h-[26px] relative shrink-0 flex items-center justify-center">
                            <Image
                              src={project.logoUrl}
                              alt={`${project.title} logo`}
                              width={26}
                              height={26}
                              className="w-full h-full rounded-[6px] object-contain"
                            />
                          </div>
                        )}
                        <h3 className="font-bricolage text-base sm:text-lg lg:text-xl font-bold text-white group-hover:text-accent transition-colors tracking-tight">
                          {project.title}
                        </h3>
                      </div>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-500 group-hover:text-accent transition-colors sm:hidden"
                          aria-label={`Visit ${project.title}`}
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>

                    {/* Concise Description */}
                    <p className="mt-1.5 text-[13px] sm:text-[13.5px] text-zinc-400 font-light leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Pills with Stack Logos */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => {
                        const iconUrl = stackIcons[tag]
                        return (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-800/80 px-2.5 py-1 text-[11px] font-mono text-zinc-300 leading-none hover:border-zinc-700 transition-colors"
                          >
                            {iconUrl && (
                              <Image
                                src={iconUrl}
                                alt={`${tag} logo`}
                                width={12}
                                height={12}
                                className="w-3 h-3 object-contain shrink-0"
                              />
                            )}
                            <span className="translate-y-[0.5px]">{tag}</span>
                          </span>
                        )
                      })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-1 flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-mono font-medium text-zinc-200 bg-[#141418] hover:bg-zinc-800 hover:text-white border border-zinc-800 hover:border-zinc-700 transition-all"
                      >
                        <Github size={12} className="shrink-0" />
                        <span className="translate-y-[1px] leading-none">
                          GitHub
                        </span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium text-black bg-accent hover:brightness-110 transition-all shadow-sm"
                      >
                        <ExternalLink size={12} className="shrink-0" />
                        <span className="translate-y-[1px] leading-none">
                          Visit
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}

          {/* Empty cell closes the grid outline when the last row has one project */}
          {visibleProjects.length % 2 === 1 && (
            <div
              aria-hidden="true"
              className="hidden xl:block relative border-b border-dashed border-zinc-800/90"
            >
              <CrosshairMarker className="top-0 left-full" />
            </div>
          )}

          {/* Bottom intersection crosshairs */}
          <CrosshairMarker className="hidden xl:flex top-full left-1/2" />
          <CrosshairMarker className="top-full left-0" />
          <CrosshairMarker className="top-full left-full" />
        </div>
      </div>

        {hiddenCount > 0 && (
          <div className={`relative z-10 flex justify-center ${showAll ? "mt-10" : "-mt-20"}`}>
            <button
              type="button"
              onClick={toggle}
              aria-expanded={showAll}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#212121] py-2 pl-2 pr-5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#262626] active:scale-95"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-accent">
                <CaretDown
                  className={`size-4 text-black transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </span>
              {showAll ? "Show less" : `Show more projects (${hiddenCount})`}
            </button>
          </div>
        )}
    </div>
  </section>
  )
}

