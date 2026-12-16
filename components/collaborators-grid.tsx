"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Bank as Landmark } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

// `box` sizes each logo's bounding box so wide wordmarks and compact marks/seals
// read at a similar optical weight instead of all being stretched to fill the cell.
const WIDE = "w-[80%] h-[38%]";
const MARK = "w-[66%] h-[64%]";
const SEAL = "w-[56%] h-[66%]";

const logos: { src?: string; alt: string; box: string }[] = [
  { src: "/assets/logo/adobe.svg", alt: "Adobe", box: "w-[72%] h-[36%]" },
  { src: "/assets/logo/sega.svg", alt: "Sega", box: "w-[72%] h-[36%]" },
  { src: "/assets/logo/abb.svg", alt: "ABB", box: "w-[60%] h-[50%]" },
  { src: "/assets/logo/deutsche-bank.svg", alt: "Deutsche Bank", box: MARK },
  { src: "/assets/logo/hyatt.svg", alt: "Hyatt Group", box: "w-[76%] h-[34%]" },
  { alt: "Govt of India", box: MARK },
  { src: "/assets/logo/expressvpn.svg", alt: "ExpressVPN", box: WIDE },
  { src: "/assets/logo/jira.svg", alt: "Jira", box: "w-[66%] h-[38%]" },
  { src: "/assets/logo/t-mobile.svg", alt: "T-Mobile", box: WIDE },
  { src: "/assets/logo/cms-gov.svg", alt: "CMS.gov USA", box: "w-[78%] h-[42%]" },
  { src: "/assets/logo/unilever.svg", alt: "Unilever", box: MARK },
  { src: "/assets/logo/eeoc.svg", alt: "Equal Employment Opportunity Commission America", box: SEAL },
];

// Crosshair icon component with responsive stroke matching border thickness
const Crosshair = ({ className }: { className?: string }) => (
  <svg 
    className={cn("absolute w-6 h-6 text-white/25 pointer-events-none z-20 stroke-[1.5]", className)} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const LogoCell = ({ logo, index }: { logo: (typeof logos)[number]; index: number }) => (
  <div
    className="group relative flex aspect-[3/2] min-w-0 items-center justify-center border-b border-r border-dashed border-white/[0.12] transition-colors duration-300 hover:bg-white/[0.03]"
  >
    <div
      className={cn(
        "relative flex items-center justify-center",
        "transition-transform duration-300 group-hover:scale-105",
        logo.box,
      )}
    >
      {logo.src ? (
        <Image
          src={logo.src}
          alt={logo.alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 140px, (max-width: 1024px) 180px, 160px"
          className="pointer-events-none object-contain"
          priority={index < 6}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1.5 text-white">
          <Landmark className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
          <span className="whitespace-nowrap text-center text-xs font-semibold leading-tight sm:text-sm">
            {logo.alt}
          </span>
        </div>
      )}
    </div>
  </div>
);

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

        {/* Grid: 6 cols desktop, 3 cols tablet, 2 cols mobile (12 logos fill every row) */}
        <motion.div 
          className="relative mx-auto w-full"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Corner crosshairs, centered over the 1px outer border */}
          <Crosshair className="-top-[11.5px] -left-[11.5px]" />
          <Crosshair className="-top-[11.5px] -right-[11.5px]" />
          <Crosshair className="-bottom-[11.5px] -left-[11.5px]" />
          <Crosshair className="-bottom-[11.5px] -right-[11.5px]" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-l border-dashed border-white/[0.12]">
            {logos.map((logo, index) => (
              <LogoCell key={logo.alt} logo={logo} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
