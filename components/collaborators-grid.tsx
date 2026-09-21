"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const logos = [
  { src: "/assets/logo/logo1.svg", alt: "React" },
  { src: "/assets/logo/logo2.svg", alt: "Next.js" },
  { src: "/assets/logo/logo3.svg", alt: "Tailwind CSS" },
  { src: "/assets/logo/logo4.svg", alt: "Stripe" },
  { src: "/assets/logo/logo5.svg", alt: "VS Code" },
  { src: "/assets/logo/logo6.svg", alt: "Vercel" },
  { src: "/assets/logo/logo7.svg", alt: "Python" },
  { src: "/assets/logo/logo8.svg", alt: "TypeScript" },
  { src: "/assets/logo/logo9.svg", alt: "Docker" },
  { src: "/assets/logo/logo10.svg", alt: "GitHub" },
];

// Crosshair icon component
const Crosshair = ({ className }: { className?: string }) => (
  <svg 
    className={cn("absolute w-6 h-6 text-[#333333] pointer-events-none z-20", className)} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

// Reusable animated logo cell with bulletproof aspect-square
const LogoCell = ({ logo, index }: { logo: typeof logos[0]; index: number }) => (
  <motion.div 
    className="border-b-2 border-r-2 border-dashed border-[#1a1a1a] aspect-square flex items-center justify-center p-3.5 sm:p-5 lg:p-7 relative hover:bg-white/5 transition-colors group"
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "100px" }}
    transition={{ duration: 0.4, delay: index * 0.04 }}
  >
    <div className="relative w-full h-full flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-300">
      <Image 
        src={logo.src} 
        alt={logo.alt} 
        fill 
        sizes="(max-width: 640px) 100px, (max-width: 1024px) 160px, 200px"
        className="object-contain drop-shadow-sm" 
        priority={index < 6}
      />
    </div>
  </motion.div>
);

export default function CollaboratorsGrid() {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden z-10 bg-transparent">
      <div className="mx-auto max-w-4xl lg:max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Separate Section Heading */}
        <div className="mb-12 sm:mb-16 text-center">
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white/80 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 0.5 }}
          >
            We <span className="text-accent">Collaborated</span> with
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            We&apos;ve partnered with leading companies worldwide to deliver innovative technology and security solutions.
          </motion.p>
        </div>

        {/* The Grid Container (6 cols Desktop, 4 cols Tablet, 3 cols Mobile) */}
        <div className="relative mx-auto max-w-[340px] sm:max-w-none">
          {/* Corner Crosshairs */}
          <Crosshair className="-top-[11px] -left-[11px]" />
          <Crosshair className="-top-[11px] -right-[11px]" />
          <Crosshair className="-bottom-[11px] -left-[11px]" />
          <Crosshair className="-bottom-[11px] -right-[11px]" />

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t-2 border-l-2 border-dashed border-[#1a1a1a]">
            {/* All 10 Logos */}
            {logos.map((logo, index) => (
              <LogoCell key={logo.src} logo={logo} index={index} />
            ))}

            {/* "And More" Block (Spans 2 columns at the end) */}
            <motion.div 
              className="col-span-2 flex items-center justify-center border-b-2 border-r-2 border-dashed border-[#1a1a1a] bg-accent/5 relative hover:bg-accent/10 transition-colors group p-3 sm:p-4"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.4, delay: 0.42 }}
            >
              <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold tracking-widest sm:tracking-[0.3em] text-accent/90 uppercase text-center">
                And More...
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
