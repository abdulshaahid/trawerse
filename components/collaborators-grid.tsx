"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

const logos: { src?: string; alt: string }[] = [
  { src: "/assets/logo/adobe.svg", alt: "Adobe" },
  { src: "/assets/logo/sega.svg", alt: "Sega" },
  { src: "/assets/logo/abb.svg", alt: "ABB" },
  { src: "/assets/logo/deutsche-bank.svg", alt: "Deutsche Bank" },
  { src: "/assets/logo/hyatt.svg", alt: "Hyatt Group" },
  { alt: "Govt of India" },
  { src: "/assets/logo/expressvpn.svg", alt: "ExpressVPN" },
  { src: "/assets/logo/jira.svg", alt: "Jira" },
  { src: "/assets/logo/t-mobile.svg", alt: "T-Mobile" },
  { src: "/assets/logo/cms-gov.svg", alt: "CMS.gov USA" },
  { src: "/assets/logo/unilever.svg", alt: "Unilever" },
  { src: "/assets/logo/eeoc.svg", alt: "Equal Employment Opportunity Commission America" },
];

// Crosshair icon component with responsive stroke matching border thickness
const Crosshair = ({ className }: { className?: string }) => (
  <svg 
    className={cn("absolute w-5 h-5 sm:w-6 sm:h-6 text-[#333333] pointer-events-none z-20 stroke-[1.5] sm:stroke-2", className)} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

// Reusable logo cell with perfect aspect-square and absolute inset positioning to prevent iOS Safari flexbox blowout
const LogoCell = ({ logo, index }: { logo: typeof logos[0]; index: number }) => {
  return (
    <div 
      className="border-b sm:border-b-2 border-r sm:border-r-2 border-dashed border-[#1a1a1a] w-full aspect-square relative hover:bg-white/5 transition-colors group min-w-0 min-h-0"
    >
      <div 
        className="absolute inset-4 sm:inset-5 lg:inset-7 flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-300"
      >
        {logo.src ? (
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            unoptimized
            sizes="(max-width: 640px) 80px, (max-width: 1024px) 160px, 200px"
            className="object-contain drop-shadow-sm pointer-events-none"
            priority={index < 6}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1.5 sm:gap-2 text-white">
            <Landmark className="w-6 h-6 sm:w-9 sm:h-9 lg:w-10 lg:h-10" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-center font-semibold text-xs sm:text-base lg:text-lg leading-tight">
              {logo.alt}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default function CollaboratorsGrid() {
  return (
    <section id="collaborators" className="py-20 sm:py-24 relative overflow-hidden z-10 bg-transparent">
      <div className="mx-auto max-w-4xl lg:max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Separate Section Heading */}
        <div className="mb-12 sm:mb-16 text-center">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white/80 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
          >
            We&apos;ve <span className="text-accent">Collaborated</span> With
          </motion.h2>
          <motion.p
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We&apos;ve collaborated with <strong className="font-semibold text-white/80">leading companies worldwide</strong> to deliver <strong className="font-semibold text-white/80">innovative technology</strong> and <strong className="font-semibold text-white/80">security solutions</strong>.
          </motion.p>
        </div>

        {/* The Grid Container (6 cols Desktop, 4 cols Tablet, 3 cols Mobile) */}
        <motion.div 
          className="relative mx-auto max-w-[335px] sm:max-w-none w-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Corner Crosshairs (centered over 1px borders on mobile, 2px borders on PC) */}
          <Crosshair className="-top-[9.5px] -left-[9.5px] sm:-top-[11px] sm:-left-[11px]" />
          <Crosshair className="-top-[9.5px] -right-[9.5px] sm:-top-[11px] sm:-right-[11px]" />
          <Crosshair className="-bottom-[9.5px] -left-[9.5px] sm:-bottom-[11px] sm:-left-[11px]" />
          <Crosshair className="-bottom-[9.5px] -right-[9.5px] sm:-bottom-[11px] sm:-right-[11px]" />

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t sm:border-t-2 border-l sm:border-l-2 border-dashed border-[#1a1a1a]">
            {/* All 12 Logos */}
            {logos.map((logo, index) => (
              <LogoCell key={logo.alt} logo={logo} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
