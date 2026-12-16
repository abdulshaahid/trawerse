"use client";

import React, { useState, useCallback, useMemo, memo, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Palette, Code, Stack as Layers, Database, DeviceMobile as Smartphone, Gear as Settings, ShieldCheck } from "@phosphor-icons/react";

// Icon animation variants
const iconAnimations = {
  float: {
    y: [0, -6, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
  },
  pulse: {
    scale: [1, 1.15, 1],
    transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" as const },
  },
  rotate: {
    rotate: [0, 8, -8, 0],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
  },
  bounce: {
    y: [0, -8, 0],
    scale: [1, 1.08, 1],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
  },
  swing: {
    rotate: [0, 12, -12, 0],
    x: [0, 3, -3, 0],
    transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const },
  },
  spin: {
    rotate: [0, 360],
    transition: { duration: 8, repeat: Infinity, ease: "linear" as const },
  },
};

// Optimized Service Card with CSS-based animations
const Service = memo(({
  icon,
  name,
  description,
  delay = 0,
  animationType = "float",
}: {
  icon: React.ReactNode;
  name: string;
  description: string;
  delay?: number;
  animationType?: keyof typeof iconAnimations;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  // Memoized device detection
  const isMobile = useMemo(() => 
    typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window), 
    []
  );

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || isMobile) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const xPct = Math.max(-0.5, Math.min(0.5, (e.clientX - centerX) / rect.width));
    const yPct = Math.max(-0.5, Math.min(0.5, (e.clientY - centerY) / rect.height));
    card.style.setProperty('--mouse-x', `${xPct * 12}deg`);
    card.style.setProperty('--mouse-y', `${yPct * -12}deg`);
    card.style.setProperty('--translate-x', `${xPct * 8}px`);
    card.style.setProperty('--translate-y', `${yPct * 8}px`);
  }, [isMobile]);

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--mouse-x', '0deg');
    card.style.setProperty('--mouse-y', '0deg');
    card.style.setProperty('--translate-x', '0px');
    card.style.setProperty('--translate-y', '0px');
  }, []);

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{
        opacity: 0,
        y: 60,
        scale: 0.85,
        rotateX: -15,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: delay / 1000,
        duration: 0.8,
        type: "spring",
        stiffness: 80,
        damping: 20,
        mass: 1,
      }}
      style={{
        transform: isMobile 
          ? 'none' 
          : 'rotateX(var(--mouse-y, 0deg)) rotateY(var(--mouse-x, 0deg))',
        transformStyle: "preserve-3d",
        willChange: 'transform',
        transition: 'transform 0.3s ease-out',
      }}
      className="group relative bg-[#121212] hover:bg-[#171717] space-y-2.5 sm:space-y-3.5 rounded-2xl border border-[#1a1a1a] hover:border-white/5 p-3 sm:p-4 transition-all duration-500 ease-out cursor-default"
    >
      {/* Icon layer - deepest */}
      <motion.div
        className="flex size-fit items-center justify-center relative z-10"
        style={{
          transform: "translateZ(60px) translateX(var(--translate-x, 0px)) translateY(var(--translate-y, 0px))",
          willChange: 'transform',
        }}
        animate={isHovered
          ? { rotate: 5, scale: 1.12 }
          : iconAnimations[animationType]
        }
        transition={isHovered
          ? { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }
          : iconAnimations[animationType].transition
        }
      >
        {icon}
      </motion.div>

      {/* Text layer - middle */}
      <motion.div
        className="space-y-1 relative z-20"
        style={{
          transform: "translateZ(40px)",
          willChange: 'transform',
        }}
      >
        <h3 className="text-[13px] sm:text-sm font-medium transition-all duration-500 ease-out group-hover:text-white group-hover:tracking-wide leading-snug">
          {name}
        </h3>
        <p className="text-muted-foreground line-clamp-2 text-xs sm:text-sm transition-colors duration-500 ease-out group-hover:text-gray-300 leading-relaxed">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
});

Service.displayName = 'Service';

// Main Exported Component
const ServicesSection = () => {
  return (
    <section id="services">
      <div className="pt-12 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto flex flex-col px-6 md:grid md:max-w-5xl md:grid-cols-[1fr_1.3fr] lg:grid-cols-2 md:gap-6 lg:gap-12">
          {/* Heading for mobile - shows above service boxes */}
          <motion.h2
            className="block md:hidden text-center text-white/80 text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-8"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              delay: 0.1,
              duration: 0.7,
              type: "spring",
              stiffness: 100,
              damping: 20,
            }}
          >
            Our <span className="text-accent">Services</span> 
          </motion.h2>

          <motion.div
            className="order-last mt-12 flex flex-col justify-between md:order-first md:mt-0"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              type: "spring",
              stiffness: 70,
              damping: 22,
            }}
          >
            <div className="space-y-6">
              {/* Heading for desktop - hidden on mobile */}
              <motion.h2
                className="hidden md:block text-white/80 text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight"
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.95,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  delay: 0.15,
                  duration: 0.7,
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                }}
              >
                Our <span className="text-accent">Services</span> 
              </motion.h2>

              <motion.p
                className="text-muted-foreground text-base md:text-lg max-w-xl text-center md:text-left mx-auto md:mx-0 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  delay: 0.25,
                  duration: 0.65,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                Connect seamlessly with{" "}
                <strong className="font-semibold text-white/80">cutting-edge technologies</strong>,{" "}
                <strong className="font-semibold text-white/80">cybersecurity</strong>, and{" "}
                <strong className="font-semibold text-white/80">full-stack development</strong> across{" "}
                <strong className="font-semibold text-white/80">apps, SaaS, ERP, and secure software</strong> to
                scale your business.
              </motion.p>

              <motion.div
                className="grid grid-cols-[auto_1fr] items-start gap-4 pt-2"
                initial={{
                  opacity: 0,
                  y: 20,
                  scale: 0.95,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{
                  delay: 0.35,
                  duration: 0.65,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <div className="bg-background flex aspect-square size-16 items-center justify-center rounded-lg border">
                  <Code className="size-9" />
                </div>
                <blockquote className="text-sm">
                  <p className="italic">
                    "Trawerse delivers exceptional full-stack software, mobile apps, and enterprise platforms engineered with cutting-edge technology, ironclad security, and precision."
                  </p>
                  <div className="mt-2 flex gap-2">
                    <cite className="font-semibold not-italic">Trawerse</cite>
                    <p className="text-muted-foreground">
                      Full-Stack Software & Security Studio
                    </p>
                  </div>
                </blockquote>
              </motion.div>
            </div>
          </motion.div>

          <div
            className="-mx-6 px-6 sm:mx-auto sm:max-w-md md:mx-0 md:px-0 md:w-full md:max-w-none lg:max-w-md lg:-mx-6 lg:px-6 lg:ml-auto lg:mr-0 overflow-visible"
            style={{
              perspective: "1200px",
              WebkitMaskImage:
                'radial-gradient(ellipse 100% 100% at 50% 0%, #000 78%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 100% 100% at 50% 0%, #000 78%, transparent 100%)',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          >
            <motion.div
              initial={{ opacity: 0, x: 60, rotateY: -20 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 1,
                type: "spring",
                stiffness: 70,
                damping: 22,
              }}
              style={{ willChange: 'transform', transformOrigin: 'center center', transformStyle: 'preserve-3d' }}
            >
              <motion.div
                className="bg-[#0d0d0d] rounded-3xl border border-white/5 p-2.5 sm:p-3 shadow-lg md:pb-12 overflow-visible"
                initial={{ scale: 0.88, rotateX: 8 }}
                whileInView={{ scale: 1, rotateX: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: 0.2,
                  duration: 0.9,
                  type: "spring",
                  stiffness: 80,
                  damping: 22,
                }}
              >
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 overflow-visible">
                <Service
                  icon={<Smartphone className="size-9 text-accent" />}
                  name="Mobile & Web Apps"
                  description="Native iOS, Android, and responsive web apps engineered for speed and security."
                  delay={100}
                  animationType="float"
                />
                <Service
                  icon={<Layers className="size-9" />}
                  name="SaaS & Cloud Platforms"
                  description="Multi-tenant architectures, zero-trust cloud security, and scalable backends."
                  delay={180}
                  animationType="pulse"
                />
                <Service
                  icon={<Database className="size-9" />}
                  name="ERP & CRM Systems"
                  description="Custom enterprise resource planning with role-based access control (RBAC)."
                  delay={260}
                  animationType="rotate"
                />
                  <Service
                  icon={<ShieldCheck className="size-9 text-accent" />}
                  name="Cybersecurity & Protection"
                  description="Penetration testing, vulnerability audits, zero-trust protocols, and compliance."
                  delay={420}
                  animationType="swing"
                />
                <Service
                  icon={<Code className="size-9 text-accent" />}
                  name="Custom Software & CMS"
                  description="Bespoke enterprise software, hardened API workflows, and secure infrastructure."
                  delay={340}
                  animationType="bounce"
                />
              
                <Service
                  icon={<Settings className="size-9" />}
                  name="UI/UX & System Design"
                  description="Intuitive digital experiences, secure authentication flows, and design systems."
                  delay={500}
                  animationType="spin"
                />
              </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(ServicesSection)
