"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, useMotionValue } from "framer-motion";
import { WavePattern } from "@/components/ui/wave-pattern";
import NewAbout from "@/components/new-about";
import ServicesSection from "@/components/services-section";
import { WhyChooseTrawerse } from "@/components/why-choose-trawerse";
import ProjectShowcase from "@/components/project-showcase";
import Header from "@/components/header";
import Hero from "@/components/hero";
import FloatingContact from "@/components/floating-contact";
import CollaboratorsGrid from "@/components/collaborators-grid";
import ContributionsSection from "@/components/contributions-section";
import SplashScreen from "@/components/splash-screen";

// Load below-the-fold components with standard SSR for SEO and seamless rendering
const MarqueeDemo = dynamic(() => import("@/components/ui/marquee-demo"));
const Testimonials = dynamic(() => import("@/components/testimonials"));
const FaqSection = dynamic(() => import("@/components/faq-section"));
const ContactSection = dynamic(() => import("@/components/contact-section"));
const Footer = dynamic(() => import("@/components/ui/footer-section"));

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Lazy load GSAP only when needed for scroll animations
    let ctx: any;
    let onLenisScroll: any;
    const initGSAP = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      // Synchronize ScrollTrigger with Lenis
      if (window.__lenis) {
        onLenisScroll = () => ScrollTrigger.update();
        window.__lenis.on("scroll", onLenisScroll);
      }

      ctx = gsap.context(() => {
        // Smooth scroll animations for sections with GPU-accelerated properties
        gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((element) => {
          gsap.from(element, {
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "top 20%",
              scrub: false,
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            force3D: true,
          });
        });
      }, containerRef);
    };

    // Defer GSAP initialization to idle time
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => initGSAP());
    } else {
      setTimeout(() => initGSAP(), 100);
    }

    return () => {
      if (window.__lenis && onLenisScroll) {
        window.__lenis.off("scroll", onLenisScroll);
      }
      if (ctx) ctx.revert();
    };
  }, []);

  // Handle smooth scroll navigation when custom event is dispatched
  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<{ sectionId: string }>;
      const sectionId = customEvent.detail?.sectionId;
      if (!sectionId) return;

      const lenis = window.__lenis;

      if (sectionId === "home" || sectionId === "hero") {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const el = document.getElementById(sectionId);
      if (el) {
        const header = document.querySelector("header") as HTMLElement | null;
        const headerOffset = (header?.offsetHeight ?? 84) + 8;
        if (lenis) {
          lenis.scrollTo(el, {
            offset: -headerOffset,
            duration: 1.2,
            // If anything above the target changed height mid-scroll (images, lazy media),
            // the landing spot moved: settle onto the section's real position.
            onComplete: () => {
              const drift = el.getBoundingClientRect().top - headerOffset;
              if (Math.abs(drift) > 4) lenis.scrollTo(el, { offset: -headerOffset, duration: 0.35 });
            },
          });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    };

    window.addEventListener("navigateToSection", handleNavigate as EventListener);
    return () => {
      window.removeEventListener("navigateToSection", handleNavigate as EventListener);
    };
  }, []);

  // Throttle mouse move for better performance using useCallback (desktop only)
  const throttleTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile || throttleTimeoutRef.current) return;

      setIsDesktop(true);
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      throttleTimeoutRef.current = setTimeout(() => {
        throttleTimeoutRef.current = null;
      }, 16); // ~60fps
    },
    [cursorX, cursorY, isMobile]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-x-clip"
      onMouseMove={handleMouseMove}
    >
      {/* Universal Interactive Wave Pattern Background - spans all sections */}
      <WavePattern
        strokeColor="220, 220, 220"
        waveAmplitude={9}
        waveLength={85}
        rowSpacing={16}
        lineWidth={1}
        interactive={true}
        opacity={0.07}
      />

      {/* Universal Ambient cursor light - spans all sections (desktop only) */}
      {isDesktop && !isMobile && (
        <motion.div
          className="pointer-events-none fixed w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 z-[5] will-change-transform"
          style={{
            left: cursorX,
            top: cursorY,
            background:
              "radial-gradient(circle, rgba(100, 220, 150, 0.09) 0%, rgba(100, 220, 150, 0.04) 25%, rgba(100, 220, 150, 0.015) 50%, transparent 70%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}

      {/* Full Page Branded Splash Screen */}
      <SplashScreen />

      <Header />
      <FloatingContact />
      <main className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* New About Section */}
        <div className="relative z-20">
          <NewAbout />
        </div>

        {/* Services Section */}
        {/* Services Section */}
        <div className="relative z-10">
          <ServicesSection />
        </div>

        {/* Collaborators Grid Section */}
        <div className="relative z-10">
          <CollaboratorsGrid />
        </div>

        {/* Project Showcase Section */}
        <div className="relative z-10">
          <ProjectShowcase />
        </div>

        {/* Our Contributions Section */}
        <div className="relative z-10">
          <ContributionsSection />
        </div>

        {/* Logos Section */}
        <div className="relative z-10">
          <MarqueeDemo />
        </div>

        {/* Why Choose Trawerse Section */}
        <div className="relative z-10">
          <WhyChooseTrawerse />
        </div>

        {/* Testimonials Section */}
        <div className="relative z-10">
          <Testimonials />
        </div>

        {/* FAQ Section */}
        <div className="relative z-10">
          <FaqSection />
        </div>

        {/* Contact Section */}
        <div className="relative z-10">
          <ContactSection />
        </div>

        {/* Footer Section */}
        <div
          style={{
            position: "relative",
            contentVisibility: "auto",
            containIntrinsicSize: "400px 600px",
            contain: "layout paint style",
          }}
        >
          <Footer />
        </div>
      </main>
    </div>
  );
}
