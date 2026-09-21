"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Database, 
  CreditCard, 
  Box, 
  Palette, 
  Clock 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Contribution {
  id: string;
  category: string;
  categoryIcon: React.ComponentType<{ className?: string }>;
  date: string;
  dateCircleClass: string;
  dateBadgeClass: string;
  title: string;
  overview: string;
  percentage: string;
  status: string;
  isGreenCard?: boolean;
  avatars: string[];
}

const row1Contributions: Contribution[] = [
  {
    id: "nextjs",
    category: "Development",
    categoryIcon: Code2,
    date: "12 Nov, Wed",
    dateCircleClass: "bg-[#203a27] text-[#7ee787] border border-[#2d5237]",
    dateBadgeClass: "bg-[#203a27] text-[#7ee787] border border-[#2d5237]",
    title: "Vercel / Next.js Framework Core",
    overview: "Optimized viewport asset pipeline and edge hydration boundaries.",
    percentage: "99%",
    status: "Review",
    isGreenCard: false,
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
    ],
  },
  {
    id: "supabase",
    category: "Development",
    categoryIcon: Database,
    date: "12 Nov, Wed",
    dateCircleClass: "bg-[#8ddbbd] text-black border border-black/10",
    dateBadgeClass: "bg-[#8ddbbd] text-black border border-black/10",
    title: "Real-Time CDC & RLS Scaling Engine",
    overview: "High-throughput WebSocket broadcast pipelines for database event streams.",
    percentage: "100%",
    status: "Completed",
    isGreenCard: true,
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Zara&size=64",
    ],
  },
];

const row2Contributions: Contribution[] = [
  {
    id: "stripe",
    category: "FinTech",
    categoryIcon: CreditCard,
    date: "5 Nov, Tue",
    dateCircleClass: "bg-[#3a2024] text-[#fca5a5] border border-[#522d33]",
    dateBadgeClass: "bg-[#3a2024] text-[#fca5a5] border border-[#522d33]",
    title: "Idempotent Multi-Currency Settlement",
    overview: "Fault-tolerant webhook delivery & deduplication transaction engine.",
    percentage: "84%",
    status: "In progress",
    isGreenCard: false,
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo&size=64",
    ],
  },
  {
    id: "docker",
    category: "DevOps",
    categoryIcon: Box,
    date: "10 Nov, Tue",
    dateCircleClass: "bg-[#382b18] text-[#fde047] border border-[#503d22]",
    dateBadgeClass: "bg-[#382b18] text-[#fde047] border border-[#503d22]",
    title: "Multi-Arch Container Tooling",
    overview: "Multistage build caching and automated CVE vulnerability mitigation.",
    percentage: "78%",
    status: "In progress",
    isGreenCard: false,
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Zara&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
    ],
  },
  {
    id: "tailwind",
    category: "Design",
    categoryIcon: Palette,
    date: "13 Nov, Sun",
    dateCircleClass: "bg-[#203a27] text-[#7ee787] border border-[#2d5237]",
    dateBadgeClass: "bg-[#203a27] text-[#7ee787] border border-[#2d5237]",
    title: "GPU-Accelerated Motion Tokens",
    overview: "Fluid subpixel micro-animation and dark mode contrast helpers for OLED.",
    percentage: "95%",
    status: "In progress",
    isGreenCard: false,
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&size=64",
    ],
  },
];

function ContributionCard({ item }: { item: Contribution }) {
  const CategoryIcon = item.categoryIcon;

  return (
    <div
      className={cn(
        "rounded-[32px] sm:rounded-[36px] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 min-h-[220px] sm:min-h-[240px]",
        item.isGreenCard 
          ? "bg-[#a3e6cd] text-black border border-emerald-300/40" 
          : "bg-[#181818] text-white border border-white/10"
      )}
    >
      {/* Top: Pill Badges (Category on Left, Date on Right - exactly like reference) */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
          {/* Left Category Pill: Pill container with solid black circle on left + category label */}
          <div className={cn(
            "inline-flex items-center gap-2 pl-1 pr-3.5 py-1 rounded-full text-xs font-semibold",
            item.isGreenCard
              ? "bg-white/80 text-black border border-black/10"
              : "bg-[#242424] text-white border border-white/10"
          )}>
            <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center shrink-0">
              <CategoryIcon className="w-2.5 h-2.5 text-white" />
            </div>
            <span>{item.category}</span>
          </div>

          {/* Right Date Pill: Circular Clock Icon Button + Date Capsule */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className={cn("w-7 h-7 rounded-full flex items-center justify-center shrink-0", item.dateCircleClass)}>
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div className={cn("px-3 py-1 rounded-full text-xs font-semibold", item.dateBadgeClass)}>
              <span>{item.date}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className={cn(
          "text-base sm:text-lg font-bold tracking-tight leading-snug mb-1.5",
          item.isGreenCard ? "text-black" : "text-white"
        )}>
          {item.title}
        </h3>

        {/* Overview Description */}
        <p className={cn(
          "text-xs sm:text-sm font-normal leading-relaxed line-clamp-2",
          item.isGreenCard ? "text-neutral-800" : "text-neutral-400"
        )}>
          {item.overview}
        </p>
      </div>

      {/* Bottom Row: Metric on Left, Avatars on Right */}
      <div className="flex items-end justify-between pt-6">
        <div>
          <div className={cn(
            "text-3xl sm:text-4xl font-bold tracking-tight",
            item.isGreenCard ? "text-black" : "text-white"
          )}>
            {item.percentage}
          </div>
          <div className={cn(
            "text-xs font-medium mt-0.5",
            item.isGreenCard ? "text-neutral-700" : "text-neutral-400"
          )}>
            {item.status}
          </div>
        </div>

        {/* Stacked Round Avatars */}
        <div className="flex -space-x-2">
          {item.avatars.map((avatar, idx) => (
            <img
              key={idx}
              src={avatar}
              alt=""
              width={36}
              height={36}
              className={cn(
                "w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover",
                item.isGreenCard ? "border-2 border-[#a3e6cd]" : "border-2 border-[#181818]"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContributionsSection() {
  return (
    <section 
      id="contributions" 
      className="py-16 sm:py-20 bg-transparent z-10"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Clean Header matching screenshot (LineUp / Trending style) */}
        <div className="flex items-baseline gap-2.5 mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Contributions
          </h2>
          <span className="text-base sm:text-xl font-normal text-neutral-400">
            5
          </span>
        </div>

        {/* Contributions Cards: Row 1 (2 cards) and Row 2 (3 cards) */}
        <div className="space-y-4 sm:space-y-5">
          {/* Row 1: 2 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {row1Contributions.map((item) => (
              <ContributionCard key={item.id} item={item} />
            ))}
          </div>

          {/* Row 2: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {row2Contributions.map((item) => (
              <ContributionCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
