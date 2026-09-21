"use client";

import { 
  HeartPulse,
  PhoneCall,
  Sparkles,
  CreditCard,
  Truck,
  Droplets,
  Clock 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Contribution {
  id: string;
  category: string;
  categoryIcon: React.ComponentType<{ className?: string }>;
  date: string;
  title: string;
  overview: string;
  percentage: string;
  status: string;
  avatars: string[];
  keyAreas: string[];
  colSpanClass: string;
}

const contributions: Contribution[] = [
  {
    id: "xtract",
    category: "Healthcare / RCM",
    categoryIcon: HeartPulse,
    date: "2026",
    title: "Xtract",
    overview: "Healthcare RCM automation platform that converts EOB and lockbox documents into structured EDI 835/837 data and processes 100K+ claims daily.",
    percentage: "100K+",
    status: "Claims / Day",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Zara&size=64",
    ],
    keyAreas: ["EDI", "Automation", "AWS", "PostgreSQL", "Celery", "Elasticsearch"],
    colSpanClass: "lg:col-span-2",
  },
  {
    id: "nuva",
    category: "AI / Telecom",
    categoryIcon: PhoneCall,
    date: "2025",
    title: "Nuva",
    overview: "Telecom-grade AI voice and chat platform supporting real-time messaging, ASR, and Human-in-the-Loop processing for contact center workflows.",
    percentage: "99.9%",
    status: "Telecom SLA",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
    ],
    keyAreas: ["AI", "ASR", "WebSockets", "Django Channels", "Redis"],
    colSpanClass: "lg:col-span-1",
  },
  {
    id: "nuropedia",
    category: "AI / WordPress",
    categoryIcon: Sparkles,
    date: "2025",
    title: "Nuropedia",
    overview: "AI-powered WordPress chatbot plugin providing instant answers, multilingual support, document AI, and calendar integration.",
    percentage: "100%",
    status: "Plugin Verified",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Zara&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&size=64",
    ],
    keyAreas: ["AI Chatbot", "Document AI", "Multilingual Support", "WordPress", "API Integrations"],
    colSpanClass: "lg:col-span-1",
  },
  {
    id: "water-management",
    category: "Government / IoT",
    categoryIcon: Droplets,
    date: "2026",
    title: "Water Resource Management Platform",
    overview: "Government-focused platform for managing water resources using sensor data and web dashboards for monitoring and operational management.",
    percentage: "24/7",
    status: "Sensor Telemetry",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo&size=64",
    ],
    keyAreas: ["IoT", "Sensor Integration", "Web Dashboards", "Data Monitoring", "Government Systems"],
    colSpanClass: "lg:col-span-2",
  },
  {
    id: "waste-management",
    category: "Logistics / Fleet",
    categoryIcon: Truck,
    date: "2025",
    title: "Waste Management Platform",
    overview: "Waste management platform with real-time truck and driver tracking, route planning, and route optimization.",
    percentage: "96%",
    status: "Route Efficiency",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Zara&size=64",
    ],
    keyAreas: ["GPS Tracking", "Real-time Location", "Route Planning", "Route Optimization", "Logistics"],
    colSpanClass: "lg:col-span-2",
  },
  {
    id: "nurae",
    category: "Booking / Payments",
    categoryIcon: CreditCard,
    date: "2024",
    title: "Nurae",
    overview: "Booking and service-provider platform with booking workflows, provider KYC, escrow payments, and secure memory and vault systems.",
    percentage: "100%",
    status: "Escrow Secured",
    avatars: [
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo&size=64",
      "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&size=64",
    ],
    keyAreas: ["Booking Systems", "KYC", "Stripe Connect", "Escrow Payments", "Security"],
    colSpanClass: "lg:col-span-1",
  },
];

const coreTechnologies = [
  "Django",
  "Django REST Framework",
  "PostgreSQL",
  "Redis",
  "Celery",
  "Elasticsearch",
  "WebSockets",
  "AWS",
  "Docker",
  "SFTP",
  "X12 EDI",
  "Stripe Connect",
  "AI",
  "Document AI",
  "IoT",
];

function ContributionCard({ item }: { item: Contribution }) {
  const CategoryIcon = item.categoryIcon;
  const isWide = item.colSpanClass.includes("col-span-2");

  return (
    <div
      className={cn(
        "rounded-[32px] sm:rounded-[36px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 bg-white/[0.04] backdrop-blur-md text-white border border-dashed border-white/20  group",
        item.colSpanClass
      )}
    >
      {/* Top: Pill Badges (Category on Left, Date on Right) */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
          {/* Left Category Pill: Pill container with solid black circle on left + category label */}
          <div className="inline-flex items-center gap-2 pl-1 pr-3.5 h-7 rounded-full text-xs font-semibold bg-[#242424] text-white">
            <div className="w-5 h-5 rounded-full bg-black flex items-center justify-center shrink-0">
              <CategoryIcon className="w-2.5 h-2.5 text-white" />
            </div>
            <span>{item.category}</span>
          </div>

          {/* Right Date Pill: Clock circle and date pill adjacent */}
          <div className="flex items-center gap-0.5 shrink-0">
            <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-accent text-black">
              <Clock className="w-3.5 h-3.5 text-black stroke-[2.2]" />
            </div>
            <div className="h-7 px-3 rounded-full flex items-center justify-center text-xs font-semibold bg-accent text-black leading-none">
              <span>{item.date}</span>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className={cn(
          "font-bold tracking-tight leading-snug mb-1.5 text-white",
          isWide ? "text-lg sm:text-xl lg:text-2xl" : "text-base sm:text-lg"
        )}>
          {item.title}
        </h3>

        {/* Overview Description */}
        <p className={cn(
          "font-normal leading-relaxed text-neutral-400",
          isWide ? "text-xs sm:text-sm lg:text-[15px] max-w-2xl" : "text-xs sm:text-sm"
        )}>
          {item.overview}
        </p>

        {/* Key Areas / Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-4">
          {item.keyAreas.map((tag) => (
            <span
              key={tag}
              className="text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/[0.05] text-neutral-300 border border-white/[0.08] group-hover:border-white/20 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Row: Metric on Left, Avatars on Right */}
      <div className="flex items-end justify-between pt-5 sm:pt-6 mt-6 border-t border-white/5">
        <div>
          <div className={cn(
            "font-bold tracking-tight text-white",
            isWide ? "text-3xl sm:text-4xl lg:text-5xl" : "text-3xl sm:text-4xl"
          )}>
            {item.percentage}
          </div>
          <div className="text-xs font-medium mt-0.5 text-neutral-400">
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
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border-2 border-neutral-900"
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
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="flex items-baseline gap-2.5 mb-3">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Contributions
            </h2>
            <span className="text-base sm:text-xl font-normal text-neutral-400">
              6
            </span>
          </div>
          <p className="text-neutral-400 text-sm sm:text-base max-w-4xl leading-relaxed">
            Experience building production-grade platforms across healthcare, AI, telecom, payments, logistics, government, and IoT, with a focus on scalable backend systems, real-time communication, automation, data processing, cloud infrastructure, APIs, and intelligent workflows.
          </p>
        </div>

        {/* Contributions Bento Grid: Alternating 2+1, 1+2, 2+1 on computer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {contributions.map((item) => (
            <ContributionCard key={item.id} item={item} />
          ))}
        </div>

        {/* Core Technologies Pill Strip */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-dashed border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 shrink-0">
              Core Technologies:
            </span>
            <div className="flex flex-wrap gap-2">
              {coreTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.04] text-neutral-300 border border-white/10  hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
