"use client";

import { motion } from "framer-motion";
import { 
  Zap, 
  Database, 
  CreditCard, 
  Box, 
  Palette, 
  ArrowUpRight, 
  GitCommit,
  CheckCircle2,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Contribution {
  id: string;
  company: string;
  role: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  technologies: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBorder: string;
  glowColor: string;
  featured?: boolean;
}

const contributions: Contribution[] = [
  {
    id: "nextjs-vercel",
    company: "Vercel / Next.js Ecosystem",
    role: "Core Framework & Performance",
    title: "Edge Hydration & Viewport Asset Pipeline Optimization",
    description:
      "Engineered optimizations for responsive image rendering pipelines and edge caching headers. Streamlined client hydration boundaries to eliminate layout shifts on dynamic mobile viewports and reduced First Contentful Paint across globally distributed edge nodes.",
    metric: "-38% Latency",
    metricLabel: "Edge TTFB & Hydration Time",
    technologies: ["Next.js", "TypeScript", "Vercel Edge", "Web Vitals"],
    icon: Zap,
    accentColor: "text-white",
    badgeBorder: "border-white/20 bg-white/5",
    glowColor: "rgba(255, 255, 255, 0.12)",
    featured: true,
  },
  {
    id: "supabase-postgres",
    company: "Supabase / PostgreSQL Cloud",
    role: "Database Architecture & Realtime",
    title: "Realtime Change-Data-Capture (CDC) & Row-Level Security Scaling",
    description:
      "Contributed high-throughput WebSocket broadcast pipelines for database event streams. Hardened Row-Level Security (RLS) query evaluation patterns for enterprise multi-tenant workloads, ensuring instant event propagation with zero memory leaks.",
    metric: "150K+ Sockets",
    metricLabel: "Concurrent Realtime Streams",
    technologies: ["PostgreSQL", "Supabase", "Go", "WebSockets", "Docker"],
    icon: Database,
    accentColor: "text-emerald-400",
    badgeBorder: "border-emerald-500/20 bg-emerald-500/10",
    glowColor: "rgba(16, 185, 129, 0.15)",
    featured: true,
  },
  {
    id: "stripe-fintech",
    company: "Stripe & FinTech Systems",
    role: "Payment Gateway & Reliability",
    title: "Idempotent Multi-Currency Settlement & Webhook Orchestrator",
    description:
      "Architected fault-tolerant webhook delivery pipelines with automatic exponential backoff and replay-safe transaction deduplication, ensuring zero duplicate charges and 100% reconciliation accuracy during regional network partitions.",
    metric: "99.999%",
    metricLabel: "Transaction Delivery Uptime",
    technologies: ["Stripe API", "Node.js", "Redis", "Distributed Queues"],
    icon: CreditCard,
    accentColor: "text-indigo-400",
    badgeBorder: "border-indigo-500/20 bg-indigo-500/10",
    glowColor: "rgba(99, 102, 241, 0.15)",
  },
  {
    id: "docker-tooling",
    company: "Docker & Container Ecosystem",
    role: "DevOps & Container Hardening",
    title: "Multi-Arch Lightweight Container Build & Security Hardening",
    description:
      "Contributed container build recipes and automated CVE vulnerability mitigation layers. Optimized multistage caching for ARM64/AMD64 cross-compilation, shrinking production image footprints and accelerating deployment cycles.",
    metric: "-60% Image Size",
    metricLabel: "Production Container Footprint",
    technologies: ["Docker", "Linux / Alpine", "GitHub Actions", "Bash"],
    icon: Box,
    accentColor: "text-sky-400",
    badgeBorder: "border-sky-500/20 bg-sky-500/10",
    glowColor: "rgba(14, 165, 233, 0.15)",
  },
  {
    id: "tailwind-ui",
    company: "Tailwind CSS & UI Core",
    role: "Design Engineering & Web Animations",
    title: "GPU-Accelerated Micro-Animations & Dark Mode Glassmorphism Tokens",
    description:
      "Contributed utility extensions for high-framerate CSS transitions and fluid typography calculation scales. Designed accessible contrast tokens and subpixel border-rendering helpers specifically tuned for OLED mobile screens.",
    metric: "60 FPS",
    metricLabel: "Guaranteed Animation Rate",
    technologies: ["Tailwind CSS", "CSS Houdini", "Framer Motion", "PostCSS"],
    icon: Palette,
    accentColor: "text-cyan-400",
    badgeBorder: "border-cyan-500/20 bg-cyan-500/10",
    glowColor: "rgba(6, 182, 212, 0.15)",
  },
];

export default function ContributionsSection() {
  return (
    <section 
      id="contributions" 
      className="relative py-20 sm:py-28 overflow-hidden bg-transparent z-10"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="w-[600px] h-[350px] bg-accent/5 rounded-full blur-[120px] opacity-60" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 space-y-3">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="bg-gradient-to-b from-gray-200 via-white to-gray-300 bg-clip-text text-transparent">
              Our{" "}
            </span>
            <span className="text-accent">Contributions</span>
          </motion.h2>

          <motion.p
            className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            High-impact technical architecture, open-source modules, and reliability solutions we&apos;ve contributed to industry platforms worldwide.
          </motion.p>
        </div>

        {/* Contributions Grid: 2 large cards on row 1, 3 cards on row 2 on desktop */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-7"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {contributions.map((item, index) => {
            const Icon = item.icon;
            // First 2 items span 3 columns each (50% each on row 1)
            // Last 3 items span 2 columns each (33.3% each on row 2)
            const colSpan = index < 2 ? "lg:col-span-3" : "lg:col-span-2";

            return (
              <div
                key={item.id}
                className={cn(
                  colSpan,
                  "group relative rounded-2xl border border-white/10 bg-neutral-950/80 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl overflow-hidden"
                )}
                style={{
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)"
                }}
              >
                {/* Subtle hover gradient glow */}
                <div 
                  className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: item.glowColor }}
                />

                {/* Top: Company Header & Badge */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={cn("p-2.5 rounded-xl border flex items-center justify-center", item.badgeBorder)}>
                        <Icon className={cn("w-5 h-5", item.accentColor)} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white/90 tracking-wide">
                          {item.company}
                        </h4>
                        <span className="text-xs text-neutral-400 block font-mono">
                          {item.role}
                        </span>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-lg border border-white/5 bg-white/[0.02] flex items-center justify-center text-neutral-400 group-hover:text-accent group-hover:border-accent/30 transition-colors">
                      <GitCommit className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-accent/95 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Bottom: Impact Metric & Tech Stack */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  {/* Highlight Metric Pill */}
                  <div className="flex items-center justify-between bg-white/[0.03] border border-white/5 rounded-xl px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span className="text-xs text-neutral-400 font-medium">
                        {item.metricLabel}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-accent font-mono">
                      {item.metric}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-neutral-300 group-hover:border-white/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
