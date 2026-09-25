"use client";

import { useRef, memo, useMemo, useState, useEffect } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import CurvedLoop from "@/components/ui/CurvedLoop";

// Rise-up reveal animation variants for the glassmorphism About container
const containerVariants = {
  hidden: {
    y: 180,
    opacity: 0,
    scale: 0.93,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
};

const curvedLoopVariants = {
  hidden: {
    y: 120,
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
};

const NewAbout = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);

  const featuresInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.8, 1, 1, 0.8]
  );

  const smoothY = useSpring(y, { stiffness: 80, damping: 25, mass: 0.8 });

  // Compute viewport width safely for SSR
  const vw = useMemo(() => (typeof window !== 'undefined' ? window.innerWidth : 1200), []);

  // Direct pixel lock for mobile browsers (stops iOS Chrome from squishing)
  const [aboutMinHeight, setAboutMinHeight] = useState<string | undefined>(undefined);

  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch && window.screen) {
      const isPortrait = window.innerHeight > window.innerWidth;
      const sDim = isPortrait
        ? Math.max(window.screen.height, window.screen.width)
        : Math.min(window.screen.height, window.screen.width);
      const largeH = isPortrait ? sDim - 54 : sDim - 24;
      setAboutMinHeight(`${Math.max(window.innerHeight, largeH)}px`);
    } else {
      setAboutMinHeight(`${window.innerHeight}px`);
    }
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ minHeight: aboutMinHeight || "var(--actual-viewport-height, 100vh)" }}
      className="relative z-10 flex items-center justify-center pt-8 pb-24 sm:pt-16 sm:pb-32 overflow-visible"
    >
      {/* Gradient background effects (desktop only for locked 60fps mobile scroll) */}
      <div className="hidden md:block absolute inset-0 -z-10">
        <motion.div
          style={{
            y: smoothY,
            willChange: "transform",
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        />
        <motion.div
          style={{
            y: useTransform(scrollYProgress, [0, 1], [-100, 100]),
            willChange: "transform",
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.04) 0%, transparent 70%)",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Container without heavy backdrop blur */}
          <motion.div
            className="max-w-7xl mx-auto relative z-10"
            variants={containerVariants}
            transition={{ 
              duration: 0.85,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="relative z-10 bg-gradient-to-b from-black/95 via-black/90 via-70% to-transparent rounded-3xl md:rounded-[2.5rem] px-4 py-12 sm:px-10 sm:py-18 md:px-8 md:py-20 lg:px-10 lg:py-20 xl:px-10 xl:py-20 shadow-2xl shadow-black/50">
              {/* Multiple layers for depth */}
              <div className="absolute inset-0 rounded-3xl md:rounded-[2.5rem] bg-gradient-to-b from-accent/10 via-accent/5 via-70% to-transparent pointer-events-none" />
              <div className="absolute inset-0 rounded-3xl md:rounded-[2.5rem] bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.12),transparent_60%)] pointer-events-none" />

              {/* Moving ambient light effects - Left to Right Smooth with pure radial gradients */}
              <motion.div
                className="hidden md:block absolute top-1/4 left-0 w-72 h-72 md:w-96 md:h-96 rounded-full pointer-events-none"
                style={{
                  willChange: "transform, opacity",
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, transparent 70%)",
                }}
                initial={{ x: -100, opacity: 0 }}
                animate={{
                  x: [-100, vw],
                  opacity: [0, 0.18, 0.18, 0],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="hidden md:block absolute top-1/2 left-0 w-80 h-80 md:w-[400px] md:h-[400px] rounded-full pointer-events-none"
                style={{
                  willChange: "transform, opacity",
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)",
                }}
                initial={{ x: -120, opacity: 0 }}
                animate={{
                  x: [-120, vw],
                  opacity: [0, 0.15, 0.15, 0],
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 5,
                }}
              />
              <motion.div
                className="hidden md:block absolute top-1/3 left-0 w-64 h-64 md:w-80 md:h-80 rounded-full pointer-events-none"
                style={{
                  willChange: "transform, opacity",
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
                }}
                initial={{ x: -80, opacity: 0 }}
                animate={{
                  x: [-80, vw],
                  opacity: [0, 0.20, 0.20, 0],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 10,
                }}
              />
              <motion.div
                className="hidden md:block absolute bottom-1/3 left-0 w-72 h-72 md:w-96 md:h-96 rounded-full pointer-events-none"
                style={{
                  willChange: "transform, opacity",
                  background:
                    "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, transparent 70%)",
                }}
                initial={{ x: -100, opacity: 0 }}
                animate={{
                  x: [-100, vw],
                  opacity: [0, 0.16, 0.16, 0],
                }}
                transition={{
                  duration: 22,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 15,
                }}
              />

              {/* Content */}
              <div className="relative z-10 space-y-6 sm:space-y-8 md:space-y-6">
                {/* Title */}
                <div ref={titleRef} className="text-center">
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] tracking-tight">
                    <span className="bg-gradient-to-b from-gray-200 via-white to-gray-300 bg-clip-text text-transparent [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]">
                      We Build{" "}
                    </span>
                    <span className="text-accent relative inline-block">
                      Exceptional
                      <svg
                        className="absolute -bottom-1 left-0 w-full"
                        height="6"
                        viewBox="0 0 200 6"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 4C50 2 100 2 199 4"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    <br className="hidden sm:block" />
                    <span className="bg-gradient-to-b from-gray-200 via-white to-gray-100 bg-clip-text text-transparent [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]">
                      Digital Experiences
                    </span>
                  </h2>
                </div>

                {/* Description */}
                <div
                  ref={descRef}
                  className="space-y-4 sm:space-y-7 md:space-y-8 max-w-3xl xl:max-w-5xl mx-auto text-center"
                >
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-foreground/80 leading-relaxed">
                    At Trawerse, we build <strong className="font-semibold text-white/80">high-performance web platforms</strong>, <strong className="font-semibold text-white/80">mobile apps</strong>, <strong className="font-semibold text-white/80">SaaS ecosystems</strong>, <strong className="font-semibold text-white/80">ERP & CRM systems</strong>, and <strong className="font-semibold text-white/80">custom software</strong> with <strong className="font-semibold text-white/80">enterprise-grade security</strong> that drive real business growth. We&apos;re digital craftsmen, engineering <strong className="font-semibold text-white/80">scalable architectures</strong>, <strong className="font-semibold text-white/80">bulletproof protection</strong>, and <strong className="font-semibold text-white/80">seamless user experiences</strong> that stand out and perform. Every system is built to safeguard your data, scale your operations, and elevate your brand.
                  </p>
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-foreground/85 leading-relaxed"></p>
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-foreground/85 leading-relaxed"></p>
                  <div className="w-14 sm:w-14 md:w-16 h-0.5 bg-accent/50 mx-auto rounded-full" />
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-foreground/80 leading-relaxed"></p>
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-foreground/90 leading-relaxed font-medium">
                    At Trawerse, innovation and security aren't afterthoughts — they're our core foundation.
                  </p>
                  <p className="text-base sm:text-lg md:text-xl lg:text-xl text-accent/90 leading-relaxed font-semibold">
                    We engineer. We protect. We scale.
                  </p>
                  <p className="text-sm sm:text-base md:text-lg lg:text-lg text-foreground/70 leading-relaxed italic">
                    Because your brand deserves nothing less than extraordinary, ironclad performance.
                  </p>
                </div>
              </div>

              {/* Bottom accent line */}
            </div>
          </motion.div>
        </div>

        {/* Curved Loop Marquee - Full Width */}
        <motion.div
          className="absolute z-30 bottom-11 sm:bottom-24 md:bottom-20 lg:bottom-14 left-0 right-0 w-full px-0 overflow-visible origin-center"
          variants={curvedLoopVariants}
          transition={{ 
            duration: 0.85,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="scale-50 sm:scale-65 md:scale-100">
            <CurvedLoop
              marqueeText="Trawerse ✦ Mobile & Web Apps ✦ Cybersecurity & Protection ✦ Scalable SaaS & ERP ✦ CRM & Custom Software ✦ Data Security ✦ High Performance ✦"
              speed={1.5}
              curveAmount={100}
              direction="left"
              className="text-accent/80 text-sm sm:text-base md:text-4xl lg:text-5xl xl:text-6xl font-bold"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default memo(NewAbout);