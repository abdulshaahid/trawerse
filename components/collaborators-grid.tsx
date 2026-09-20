"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const logos = [
  { src: "/assets/logo/logo1.svg", alt: "Collaborator 1" },
  { src: "/assets/logo/logo2.svg", alt: "Collaborator 2" },
  { src: "/assets/logo/logo3.svg", alt: "Collaborator 3" },
  { src: "/assets/logo/logo4.svg", alt: "Collaborator 4" },
  { src: "/assets/logo/logo5.svg", alt: "Collaborator 5" },
  { src: "/assets/logo/logo6.svg", alt: "Collaborator 6" },
  { src: "/assets/logo/logo7.svg", alt: "Collaborator 7" },
  { src: "/assets/logo/logo8.svg", alt: "Collaborator 8" },
  { src: "/assets/logo/logo9.svg", alt: "Collaborator 9" },
  { src: "/assets/logo/logo10.svg", alt: "Collaborator 10" },
];

// Crosshair icon component
const Crosshair = ({ className }: { className?: string }) => (
  <svg 
    className={cn("absolute w-6 h-6 text-[#333333] pointer-events-none", className)} 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

// Reusable animated logo cell
const LogoCell = ({ logo }: { logo: typeof logos[0] }) => (
  <motion.div 
    className="border-b-2 border-r-2 border-dashed border-[#1a1a1a] relative hover:bg-white/5 transition-colors group overflow-hidden"
    variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
  >
    {/* Bulletproof aspect square hack for iOS Safari */}
    <div className="w-full pt-[100%]" />
    <div className="absolute inset-4 sm:inset-6 lg:inset-10 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
      <Image src={logo.src} alt={logo.alt} fill className="object-contain drop-shadow-sm" />
    </div>
  </motion.div>
);

export default function CollaboratorsGrid() {
  return (
    <section className="py-24 relative overflow-hidden z-10 bg-transparent">
      <div className="mx-auto max-w-4xl lg:max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Separate Section Heading */}
        <div className="mb-16 text-center">
          <motion.h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white/80 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            We <span className="text-accent">Collaborated</span> with
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We've partnered with leading companies worldwide to deliver innovative technology and security solutions.
          </motion.p>
        </div>

        {/* The Grid Container (6 cols Desktop, 4 cols Tablet, 3 cols Mobile) */}
        <div className="relative mx-auto max-w-[335px] sm:max-w-none">
          {/* Corner Crosshairs */}
          <Crosshair className="-top-[11px] -left-[11px]" />
          <Crosshair className="-top-[11px] -right-[11px]" />
          <Crosshair className="-bottom-[11px] -left-[11px]" />
          <Crosshair className="-bottom-[11px] -right-[11px]" />

          <motion.div 
            className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 grid-flow-dense border-t-2 border-l-2 border-dashed border-[#1a1a1a]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.05 } }
            }}
          >
            {/* All 10 Logos */}
            <LogoCell logo={logos[0]} />
            <LogoCell logo={logos[1]} />
            <LogoCell logo={logos[2]} />
            <LogoCell logo={logos[3]} />
            <LogoCell logo={logos[4]} />
            <LogoCell logo={logos[5]} />
            <LogoCell logo={logos[6]} />
            <LogoCell logo={logos[7]} />
            <LogoCell logo={logos[8]} />
            <LogoCell logo={logos[9]} />

            {/* "And More" Block (Spans 2 columns at the end) */}
            <motion.div 
              className="col-span-2 row-span-1 border-b-2 border-r-2 border-dashed border-[#1a1a1a] bg-accent/5 relative hover:bg-accent/10 transition-colors group"
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
            >
              <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4">
                <span className="text-xs sm:text-sm md:text-base lg:text-lg font-medium tracking-widest sm:tracking-[0.3em] text-accent/70 uppercase text-center">And More...</span>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
