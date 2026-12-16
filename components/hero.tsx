"use client";

import { useEffect, useState, useRef, useMemo, useCallback, memo, forwardRef } from "react";
import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}
import TrueFocus from "@/components/ui/true-focus";
import { ArrowDown, Eye, Code as Code2, Palette, Layout, Database, HardDrives as Server, DeviceMobile as Smartphone, Globe, Cpu, Stack as Layers, Monitor, PenNib as PenTool, TerminalWindow as Terminal, Cloud, Shield } from "@phosphor-icons/react";

// Static floating icons configuration
// Mobile: base classes (<768px)
// iPad Mini / standard tablets: md: classes (768px - 1023px)
// iPad Pro / large tablets: lg: classes (1024px - 1279px) — tailored so icons never collide with text
// PC: xl: classes (>=1280px) — exact original resting positions
const FLOATING_ICONS_CONFIG = [
  { id: "globe", Icon: Globe, className: "top-[9%] left-[5%] md:top-[8%] md:left-[7%] lg:top-[8%] lg:left-[8%] xl:top-[8%] xl:left-[10%]" },
  { id: "smartphone", Icon: Smartphone, className: "top-[21%] right-[5%] md:top-[14%] md:left-[24%] md:right-auto lg:top-[13%] lg:left-[26%] lg:right-auto xl:top-[12%] xl:left-[28%] xl:right-auto" },
  { id: "palette", Icon: Palette, className: "top-[15%] right-[30%] md:top-[9%] md:left-[48%] md:right-auto lg:top-[10%] lg:left-[48%] lg:right-auto xl:top-[12%] xl:left-[48%] xl:right-auto" },
  { id: "code2", Icon: Code2, className: "top-[21%] left-[5%] md:top-[14%] md:left-[70%] lg:top-[13%] lg:left-[70%] xl:top-[14%] xl:left-[68%]" },
  { id: "layout", Icon: Layout, className: "top-[9%] right-[7%] md:top-[8%] md:right-[7%] lg:top-[8%] lg:right-[8%] xl:top-[9%] xl:right-[10%]" },
  { id: "database", Icon: Database, className: "top-[48%] left-[3%] md:top-[25%] md:right-[7%] md:left-auto lg:top-[25%] lg:right-[8%] lg:left-auto xl:top-[25%] xl:left-[55%] xl:right-auto" },
  { id: "server", Icon: Server, className: "bottom-[8%] left-[10%] md:bottom-[10%] md:left-[7%] lg:bottom-[10%] lg:left-[7%] xl:bottom-[15%] xl:left-[5%]" },
  { id: "cpu", Icon: Cpu, className: "bottom-[21%] right-[7%] md:top-[25%] md:left-[7%] md:bottom-auto md:right-auto lg:top-[25%] lg:left-[8%] lg:bottom-auto lg:right-auto xl:top-[48%] xl:left-[5%] xl:bottom-auto xl:right-auto" },
  { id: "layers", Icon: Layers, className: "top-[15%] left-[28%] md:top-[62%] md:right-[7%] md:left-auto lg:top-[60%] lg:right-[10%] lg:left-auto xl:top-[65%] xl:left-[65%] xl:right-auto" },
  { id: "monitor", Icon: Monitor, className: "top-[48%] right-[3%] md:top-[62%] md:left-[7%] md:right-auto lg:top-[68%] lg:left-[8%] lg:right-auto xl:top-[49%] xl:right-[12%] xl:left-auto" },
  { id: "pentool", Icon: PenTool, className: "bottom-[21%] left-[7%] md:top-[74%] md:left-[18%] md:bottom-auto lg:top-[76%] lg:left-[20%] lg:bottom-auto xl:top-[78%] xl:left-[22%] lg:right-auto xl:right-auto" },
  { id: "terminal", Icon: Terminal, className: "bottom-[22%] left-[42%] md:top-[74%] md:right-[18%] md:left-auto md:bottom-auto lg:top-[74%] lg:right-[20%] lg:left-auto lg:bottom-auto xl:top-[70%] xl:left-[52%] xl:right-auto xl:bottom-auto" },
  { id: "cloud", Icon: Cloud, className: "bottom-[10%] left-[45%] md:bottom-[8%] md:left-[46%] lg:bottom-[8%] lg:left-[46%] xl:bottom-[12%] xl:left-[38%]" },
  { id: "shield", Icon: Shield, className: "bottom-[9%] right-[12%] md:bottom-[11%] md:right-[10%] lg:bottom-[11%] lg:right-[10%] xl:bottom-[16%] xl:right-[15%]" },
] as const;

// Memoized Floating Icon Component
export interface FloatingIconController {
  handlePointer: (x: number, y: number) => void;
  handleReset: () => void;
  updateCenter: () => void;
}

// Memoized Floating Icon Component
// Outer div holds exact CSS resting position and receives GSAP scroll translation
// Inner badge holds spring physics for interactive mouse/touch magnetic evasion
const FloatingIcon = memo(
  forwardRef<
    HTMLDivElement,
    {
      id?: string;
      Icon: React.FC<React.SVGProps<SVGSVGElement>>;
      className: string;
      index: number;
      onRegister?: (index: number, controller: FloatingIconController) => void;
    }
  >(({ id, Icon, className, index, onRegister }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const centerRef = useRef<{ x: number; docY: number } | null>(null);

    // Spring physics for snappy, smooth, tactile magnetic repulsion
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, {
      stiffness: 200,
      damping: 26,
      mass: 0.45,
    });
    const springY = useSpring(y, {
      stiffness: 200,
      damping: 26,
      mass: 0.45,
    });

    const updateCenter = useCallback(() => {
      const el = rootRef.current;
      if (el && el.offsetParent !== null) {
        const rect = el.getBoundingClientRect();
        centerRef.current = {
          x: rect.left + rect.width / 2,
          docY: rect.top + (typeof window !== "undefined" ? window.scrollY : 0) + rect.height / 2,
        };
      }
    }, []);

    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    const maxDistance = isTouchDevice ? 240 : 160;
    const forceMultiplier = isTouchDevice ? 55 : 40;
    const maxDistanceSq = maxDistance * maxDistance;

    const handlePointer = useCallback(
      (clientX: number, clientY: number) => {
        const center = centerRef.current;
        if (!center) return;
        const currentViewportY = center.docY - window.scrollY;
        const dx = clientX - center.x;
        const dy = clientY - currentViewportY;
        const distanceSq = dx * dx + dy * dy;

        if (distanceSq < maxDistanceSq) {
          const distance = Math.sqrt(distanceSq);
          const angle = Math.atan2(dy, dx);
          const force = (1 - distance / maxDistance) * forceMultiplier;
          x.set(-Math.cos(angle) * force);
          y.set(-Math.sin(angle) * force);
        } else {
          if (x.get() !== 0) x.set(0);
          if (y.get() !== 0) y.set(0);
        }
      },
      [x, y, maxDistance, forceMultiplier, maxDistanceSq]
    );

    const handleReset = useCallback(() => {
      if (x.get() !== 0) x.set(0);
      if (y.get() !== 0) y.set(0);
    }, [x, y]);

    useEffect(() => {
      updateCenter();
      const timer = setTimeout(updateCenter, 150);
      if (onRegister) {
        onRegister(index, {
          handlePointer,
          handleReset,
          updateCenter,
        });
      }
      return () => {
        clearTimeout(timer);
      };
    }, [updateCenter, handlePointer, handleReset, onRegister, index]);

    return (
      <div
        ref={(el) => {
          rootRef.current = el;
          if (typeof ref === "function") {
            ref(el);
          } else if (ref) {
            (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
          }
        }}
        data-floating-icon={id}
        className={`absolute pointer-events-none select-none ${className}`}
        style={{
          transform: "translate3d(0, 0, 0)",
          WebkitBackfaceVisibility: "hidden",
          backfaceVisibility: "hidden",
        }}
      >
        <motion.div
          style={{
            x: springX,
            y: springY,
          }}
          className="pointer-events-auto cursor-pointer"
        >
          <div
            style={{
              animation: `icon-idle-float ${3.2 + (index % 4) * 0.6}s ease-in-out infinite`,
              animationDelay: `${-(index * 0.75)}s`,
              willChange: "transform",
            }}
          >
            <motion.div
              ref={badgeRef}
              data-floating-badge
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                boxShadow: "0 12px 28px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.15)",
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 p-2 md:p-2.5 rounded-2xl md:rounded-3xl bg-[#1b1b1b] border border-border/10"
            >
              <Icon className="w-5 h-5 md:w-8 md:h-8 pointer-events-none" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  })
);
FloatingIcon.displayName = "FloatingIcon";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const decorStarsRef = useRef<HTMLDivElement>(null);

  const floatingIconsRef = useRef<(HTMLDivElement | null)[]>([]);
  const iconControllersRef = useRef<FloatingIconController[]>([]);

  const handleRegisterIcon = useCallback(
    (index: number, controller: FloatingIconController) => {
      iconControllersRef.current[index] = controller;
    },
    []
  );

  // Direct pixel lock for mobile browsers (stops iOS Chrome from squishing)
  const [heroMinHeight, setHeroMinHeight] = useState<string | undefined>(undefined);

  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch && window.screen) {
      const isPortrait = window.innerHeight > window.innerWidth;
      const sDim = isPortrait
        ? Math.max(window.screen.height, window.screen.width)
        : Math.min(window.screen.height, window.screen.width);
      const largeH = isPortrait ? sDim - 54 : sDim - 24;
      setHeroMinHeight(`${Math.max(window.innerHeight, largeH)}px`);
    } else {
      setHeroMinHeight(`${window.innerHeight}px`);
    }
  }, []);

  // OPTIMIZED: Faster animations, elements hidden until animation starts
  useEffect(() => {
    if (!containerRef.current) return;

    let ctx: any;

    ctx = gsap.context(() => {
      // Decorative stars - faster animation
      if (decorStarsRef.current) {
        gsap.to(decorStarsRef.current, {
          opacity: 1,
          duration: 0.3,
          ease: "power1.out",
        });
        const children = decorStarsRef.current.children;
        if (children.length > 0) {
          gsap.from(children, {
            scale: 0,
            duration: 0.3,
            stagger: 0.05,
            ease: "back.out(1.4)",
          });
        }
      }

      // Timeline with faster sequences
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      // Faster sequence: Logo -> Title -> Subtitle -> CTA
      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: -15, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power1.out" },
        0.05
      );

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power1.out" },
        0.15
      );

      tl.fromTo(
        subheadlineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power1.out" },
        0.25
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power1.out" },
        0.35
      );

      // Trusted badge animation
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: 15, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "back.out(1.2)",
        },
        0.45
      );

      // Scroll-driven floating icons falling into About box
      // Hardware-accelerated with static precomputed numbers for locked 60/120fps on iPhone & Android
      const container = containerRef.current;
      const activeIconEls = floatingIconsRef.current.filter(Boolean) as HTMLDivElement[];

      if (activeIconEls.length > 0 && container) {
        const isMobile = window.innerWidth < 768;
        const scrollDistance = isMobile ? 540 : 650;

        // Single batch READ phase - absolutely ZERO DOM reads during scrolling!
        const containerRect = container.getBoundingClientRect();
        const containerWidth = containerRect.width;
        const containerHeight = containerRect.height;

        const iconTargets = activeIconEls.map((el, index) => {
          const badge = (el.querySelector("[data-floating-badge]") as HTMLElement) || el;
          const badgeRect = badge.getBoundingClientRect();
          const currentX = (gsap.getProperty(el, "x") as number) || 0;
          const currentY = (gsap.getProperty(el, "y") as number) || 0;

          // Natural untransformed center of visual badge relative to container
          const restingBadgeCenterX = badgeRect.left - containerRect.left - currentX + badgeRect.width / 2;
          const restingBadgeCenterY = badgeRect.top - containerRect.top - currentY + badgeRect.height / 2;

          const laneOffset = isMobile
            ? ((index % 5) - 2) * 20
            : ((index % 7) - 3) * 38;
          const depthOffset = isMobile
            ? Math.floor(index / 4) * 20
            : Math.floor(index / 5) * 28;

          const targetX = containerWidth * 0.5 + laneOffset - restingBadgeCenterX;
          const targetY = containerHeight + (isMobile ? 120 : 160) + depthOffset - restingBadgeCenterY;

          return { el, targetX, targetY };
        });

        const tlScroll = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: `+=${scrollDistance}px`,
            scrub: isMobile ? 0.8 : 0.5,
            invalidateOnRefresh: false, // Prevents snap/stuck during mobile address bar expansion/collapse
          },
        });

        iconTargets.forEach(({ el, targetX, targetY }) => {
          // Movement tween
          tlScroll.to(
            el,
            {
              x: targetX,
              y: targetY,
              ...(isMobile ? {} : { scale: 0.82 }),
              ease: "power1.inOut",
              force3D: true,
              duration: 1,
            },
            0
          );

          // Late fade — icons stay visible until 65% of the dive
          tlScroll.to(
            el,
            {
              opacity: 0,
              duration: 0.35,
            },
            0.65
          );
        });
      }
    }, containerRef);

    // Refresh layout targets on window width change (e.g. tablet rotation)
    let lastWidth = typeof window !== "undefined" ? window.innerWidth : 0;
    let resizeTimer: NodeJS.Timeout | null = null;
    const handleResize = () => {
      const currentWidth = window.innerWidth;
      if (Math.abs(currentWidth - lastWidth) > 30) {
        lastWidth = currentWidth;
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          ScrollTrigger.refresh();
        }, 150);
      }
    };
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleResize, { passive: true });

    return () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
      if (ctx) ctx.revert();
    };
  }, []);

  // Centralized high-performance pointer/touch coordinator:
  // Exactly 1 window listener, 1 RAF per frame, 0 layout reads during pointer moves/touch
  useEffect(() => {
    let rafId: number | null = null;
    let pendingX = -1000;
    let pendingY = -1000;

    const flush = () => {
      rafId = null;
      if (typeof window !== "undefined" && window.scrollY > 400) {
        const controllers = iconControllersRef.current;
        for (let i = 0; i < controllers.length; i++) {
          controllers[i]?.handleReset();
        }
        return;
      }
      if (pendingX < 0 || pendingY < 0) {
        const controllers = iconControllersRef.current;
        for (let i = 0; i < controllers.length; i++) {
          controllers[i]?.handleReset();
        }
        return;
      }
      const controllers = iconControllersRef.current;
      for (let i = 0; i < controllers.length; i++) {
        controllers[i]?.handlePointer(pendingX, pendingY);
      }
    };

    const schedule = (x: number, y: number) => {
      pendingX = x;
      pendingY = y;
      if (rafId === null) {
        rafId = requestAnimationFrame(flush);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      schedule(e.clientX, e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) schedule(t.clientX, t.clientY);
    };

    const onEnd = () => {
      pendingX = -1000;
      pendingY = -1000;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
      const controllers = iconControllersRef.current;
      for (let i = 0; i < controllers.length; i++) {
        controllers[i]?.handleReset();
      }
    };

    const onScroll = () => {
      if (typeof window !== "undefined" && window.scrollY > 400) {
        onEnd();
      }
    };

    const onResize = () => {
      const controllers = iconControllersRef.current;
      for (let i = 0; i < controllers.length; i++) {
        controllers[i]?.updateCenter();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onEnd, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    window.addEventListener("touchcancel", onEnd, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onEnd);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative z-0 w-full flex items-center justify-center overflow-visible pt-20 pb-12 sm:py-0"
      style={{
        minHeight: heroMinHeight || "var(--actual-viewport-height, 100vh)",
        touchAction: "pan-y",
        contentVisibility: "visible",
        contain: "none",
      }}
    >
      {/* Background ambient glow - unclipped so it spreads seamlessly under into about section */}
      <div className="absolute inset-0 z-0 overflow-visible pointer-events-none">
        <div
          className="absolute -bottom-48 -right-24 sm:-bottom-72 sm:-right-36 w-[550px] h-[550px] sm:w-[850px] sm:h-[850px] rounded-full pointer-events-none -z-10"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, rgba(16, 185, 129, 0.02) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Floating Icons - converges to center and moves behind About box on scroll */}
      <div className="absolute inset-0 z-10 overflow-visible pointer-events-none">
        <style>{`
          @media (orientation: landscape) and (min-width: 768px) and (max-height: 1050px) and (max-width: 1400px),
                 (orientation: landscape) and (pointer: coarse) and (min-width: 768px) and (max-height: 1050px) {
            [data-floating-icon="globe"] { top: 7% !important; left: 6% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="smartphone"] { top: 11% !important; left: 26% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="palette"] { top: 7% !important; left: 48% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="code2"] { top: 11% !important; left: 70% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="layout"] { top: 7% !important; right: 6% !important; left: auto !important; bottom: auto !important; }
            [data-floating-icon="database"] { top: 22% !important; right: 6% !important; left: auto !important; bottom: auto !important; }
            [data-floating-icon="cpu"] { top: 38% !important; right: 6% !important; left: auto !important; bottom: auto !important; }
            [data-floating-icon="monitor"] { top: 54% !important; right: 6% !important; left: auto !important; bottom: auto !important; }
            [data-floating-icon="layers"] { top: 62% !important; left: 46% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="terminal"] { top: 64% !important; left: 70% !important; right: auto !important; bottom: auto !important; }
            [data-floating-icon="server"] { bottom: 8% !important; left: 6% !important; top: auto !important; right: auto !important; }
            [data-floating-icon="pentool"] { bottom: 10% !important; left: 26% !important; top: auto !important; right: auto !important; }
            [data-floating-icon="cloud"] { bottom: 8% !important; left: 50% !important; top: auto !important; right: auto !important; }
            [data-floating-icon="shield"] { bottom: 9% !important; right: 8% !important; top: auto !important; left: auto !important; }
          }
        `}</style>
        {FLOATING_ICONS_CONFIG.map((item, index) => (
          <FloatingIcon
            key={index}
            id={item.id}
            ref={(el) => {
              floatingIconsRef.current[index] = el;
            }}
            onRegister={handleRegisterIcon}
            Icon={item.Icon}
            className={item.className}
            index={index}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Center content */}
          <div className="lg:col-span-10 text-center lg:text-left relative">
            {/* Decorative elements around title - START HIDDEN */}
            <div
              ref={decorStarsRef}
              className="flex items-center justify-center lg:justify-start gap-3 mb-4 sm:mb-6 opacity-0"
              style={{ willChange: "opacity" }}
            >
              
            </div>

            {/* Trusted Badge - START HIDDEN */}
            <div
              ref={badgeRef}
              className="relative inline-flex items-center gap-2 md:gap-3 mb-6 opacity-0 py-1 px-1 rounded-full overflow-hidden"
              style={{ willChange: "opacity, transform" }}
            >
              {/* Shimmering Background */}
              <div className="absolute inset-0 bg-[#141416]/90 border border-white/10 rounded-full" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
                animate={{
                  x: ["-150%", "150%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <div className="relative flex -space-x-2">
                {["Felix", "Luna", "Milo", "Zara"].map((seed, i) => (
                  <Image
                    key={i}
                    src={`/avatars/${seed.toLowerCase()}.svg`}
                    alt={`${seed} avatar`}
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-full object-cover border border-[#121212] bg-[#282828] relative"
                    style={{ zIndex: 4 - i }}
                  />
                ))}
              </div>
              <p
                className="relative text-foreground/80 md:text-left pr-1"
                style={{
                  fontSize: "clamp(0.8rem, 2.2vw, 0.95rem)",
                  letterSpacing: "0.03em",
                }}
              >
                <span className="text-foreground font-semibold">
                  Trusted by
                </span>{" "}
                Businesses
              </p>
            </div>

            {/* Main headline - START HIDDEN */}
            <h1
              ref={titleRef}
              className="mb-4 sm:mb-6 leading-tight opacity-0"
              style={{ willChange: "opacity, transform" }}
            >
              <div
                ref={logoRef}
                className="mb-4 opacity-0"
                style={{ willChange: "opacity, transform" }}
              >
                <Image
                  src="/trawerse.svg"
                  alt="Trawerse"
                  width={200}
                  height={60}
                  className="h-10 sm:h-12 md:h-14 lg:h-16 xl:h-20 w-auto mx-auto lg:mx-0"
                  style={{ width: "auto" }}
                  priority
                />
              </div>
              <TrueFocus
                sentence="Builds Your Dream, Perfectly."
                manualMode={false}
                borderColor="rgba(74, 222, 128, 0.74)"
                glowColor="rgba(74, 222, 128, 0.74)"
                animationDuration={0.6}
                pauseBetweenAnimations={0.5}
                wordClassName="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground"
              />
            </h1>

            {/* Subheadline - START HIDDEN */}
            <p
              ref={subheadlineRef}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground/70 max-w-4xl mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed opacity-0"
              style={{ willChange: "opacity, transform" }}
            >
              "We don't just make <span className="text-foreground font-semibold ">products</span>, we craft <span className="text-foreground font-semibold">experiences</span> with unmatched
              <span className="text-foreground font-semibold"> quality.</span>"
            </p>

            {/* CTA Buttons - START HIDDEN */}
            <div
              ref={ctaRef}
              className="flex flex-row gap-3 items-center justify-center lg:justify-start mb-12 opacity-0"
              style={{ willChange: "opacity", perspective: "1000px" }}
            >
              <button
                onClick={() => {
                  const event = new CustomEvent("navigateToSection", {
                    detail: { sectionId: "contact" },
                  });
                  window.dispatchEvent(event);
                }}
                className="group relative bg-accent hover:bg-accent/90 text-white pl-1.5 pr-4 sm:pr-5 py-1.5 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95 active:translate-y-0 flex items-center gap-2 sm:gap-2.5 overflow-hidden"
                style={{
                  boxShadow:
                    "0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                  transform: "translateZ(0)",
                  backfaceVisibility: "hidden",
                }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none"
                  style={{
                    transform: "translateZ(1px)",
                    maskImage:
                      "linear-gradient(135deg, white 0%, transparent 60%)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-full" />

                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black flex items-center justify-center transition-transform duration-300 group-hover:rotate-180 relative overflow-hidden"
                  style={{
                    boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-50" />
                  <ArrowDown
                    className="w-4 h-4 sm:w-4 sm:h-4 text-accent relative z-10"
                    aria-hidden="true"
                  />
                </div>
                <span className="whitespace-nowrap text-black font-semibold relative z-10">
                  Start Project
                </span>
              </button>

              <button
                onClick={() => {
                  const event = new CustomEvent("navigateToSection", {
                    detail: { sectionId: "work" },
                  });
                  window.dispatchEvent(event);
                }}
                className="group relative bg-[#212121] hover:bg-[#252525]  text-white pl-2 sm: pr-4 sm: py-2 sm:py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center gap-2 sm:gap-2.5 overflow-hidden"
              >
                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-110 relative overflow-hidden"
                >
                  <Eye
                    className="w-4 h-4 sm:w-4 sm:h-4 text-black relative z-10"
                    aria-hidden="true"
                  />
                </div>
                <span className="whitespace-nowrap text-foreground font-semibold relative z-10">
                  View Our Work
                </span>
              </button>
            </div>

            {/* Random decorative stars scattered around */}
            <div className="absolute top-[15%] left-[85%] hidden lg:block">
              <div className="w-4 h-4 text-accent/40 text-lg">✦</div>
            </div>
            <div className="absolute top-[35%] left-[90%] hidden lg:block">
              <div className="w-5 h-5 text-accent/30 text-xl">✦</div>
            </div>
            <div className="absolute top-[55%] left-[88%] hidden lg:block">
              <div className="w-3 h-3 text-accent/50 text-sm">✦</div>
            </div>
            <div className="absolute bottom-[25%] left-[82%] hidden lg:block">
              <div className="w-4 h-4 text-accent/35 text-base">✦</div>
            </div>
            <div className="absolute top-[25%] left-[75%] hidden lg:block">
              <div className="w-3 h-3 text-accent/45 text-sm">✦</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);
