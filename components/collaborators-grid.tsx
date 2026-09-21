"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const logos = [
  { src: "/assets/logo/adobe.svg", alt: "Adobe" },
  { src: "/assets/logo/sega.svg", alt: "Sega" },
  { src: "/assets/logo/abb.svg", alt: "ABB" },
  { src: "/assets/logo/deutsche-bank.svg", alt: "Deutsche Bank" },
  { src: "/assets/logo/hyatt.svg", alt: "Hyatt Group" },
  { src: "/assets/logo/indian-gov.svg", alt: "Indian Government" },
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

// Reusable logo cell with perfect aspect-square, refined mobile sizing, and 1px border on mobile / 2px on PC
const LogoCell = ({ logo, index }: { logo: typeof logos[0]; index: number }) => {
  const isIndianGov = logo.src.includes("indian-gov");

  return (
    <div 
      className="border-b sm:border-b-2 border-r sm:border-r-2 border-dashed border-[#1a1a1a] w-full aspect-square flex items-center justify-center p-[21px] sm:p-5 lg:p-7 relative hover:bg-white/5 transition-colors group min-w-0 min-h-0"
    >
      <div 
        className={cn(
          "relative w-full h-full flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-300",
          isIndianGov && "scale-[0.72] sm:scale-100"
        )}
      >
        <Image 
          src={logo.src} 
          alt={logo.alt} 
          fill 
          unoptimized
          sizes="(max-width: 640px) 70px, (max-width: 1024px) 160px, 200px"
          className="object-contain drop-shadow-sm pointer-events-none" 
          priority={index < 6}
        />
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
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white/80 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
          >
            We <span className="text-accent">Collaborated</span> with
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We&apos;ve collaborated with leading companies worldwide to deliver innovative technology and security solutions.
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
              <LogoCell key={logo.src} logo={logo} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
