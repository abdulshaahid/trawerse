"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    AnyProjectVisual,
    OnTimeVisual,
    PixelPerfectVisual,
    ScalableVisual,
    SecurityVisual,
} from "@/components/why-choose-visuals";

const ease = [0.16, 1, 0.3, 1] as const;

const CARD_COUNT = 5;
const HEADER_TOP = 72; // px from the viewport top where the section title pins on mobile (clears the floating navbar)
const HEADER_GAP = 36; // space between the pinned title and the first pinned card
const STACK_STEP = 8; // each later card pins a little lower so the edges of the stack peek out
const CARD_H = 400; // mobile card height, px
// The pinned title's sticky box is stretched invisibly down behind the deck so its bottom edge lines up
// with the last card's. Sticky elements release when their bottom meets the container's end, so this
// makes the title and the deck let go on the same frame. (The deck, not the title, takes the matching
// negative margin: sticky uses the margin box, so a negative margin on the title would delay its release.)
const HEADER_EXT = HEADER_GAP + (CARD_COUNT - 1) * STACK_STEP + CARD_H;

/** Tracks an element's rendered height. */
function useHeight(ref: React.RefObject<HTMLElement | null>) {
    const [h, setH] = useState(0);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setH(e.borderBoxSize?.[0]?.blockSize ?? e.contentRect.height));
        ro.observe(el);
        return () => ro.disconnect();
    }, [ref]);
    return h;
}

function useIsMobile() {
    const [mobile, setMobile] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 639px)");
        const update = () => setMobile(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);
    return mobile;
}

function FeatureCard({
    title,
    description,
    children,
    className,
    index,
    progress,
    stacked,
}: {
    title: string;
    description: string;
    children: ReactNode;
    className?: string;
    index: number;
    progress: MotionValue<number>;
    stacked: boolean;
}) {
    // On mobile, once the next card starts sliding over this one, ease it back and dim it.
    const depth = CARD_COUNT - 1 - index;
    const scale = useTransform(progress, [index / CARD_COUNT, 1], [1, 1 - depth * 0.05]);
    const dim = useTransform(progress, [index / CARD_COUNT, 1], [0, depth * 0.12]);

    return (
        <div
            className={cn(
                "max-sm:sticky max-sm:top-[calc(var(--deck-top)+var(--card-offset))] max-sm:pb-[var(--card-tail)]",
                className,
            )}
            style={
                {
                    "--card-offset": `${index * STACK_STEP}px`,
                    // Invisible tail so every card's sticky box ends level with the last card's:
                    // the whole deck then releases on the same frame and scrolls away intact.
                    "--card-tail": `${depth * STACK_STEP}px`,
                } as CSSProperties
            }
        >
            <motion.article
                className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#161616] p-5 max-sm:h-[var(--card-h)] max-sm:origin-top sm:p-6"
                style={stacked ? { scale } : undefined}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: stacked ? 0 : index * 0.07, ease }}
            >
                <div className="relative mb-5">
                    <h3 className="text-xl font-medium text-white">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{description}</p>
                </div>
                <div className="relative mt-auto">{children}</div>
                {stacked && (
                    <motion.div className="pointer-events-none absolute inset-0 z-30 bg-black" style={{ opacity: dim }} />
                )}
            </motion.article>
        </div>
    );
}

export function WhyChooseTrawerse() {
    const stackRef = useRef<HTMLDivElement>(null);
    const stacked = useIsMobile();
    const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
    const stack = { progress: scrollYProgress, stacked };
    const headerRef = useRef<HTMLDivElement>(null);
    const headerH = useHeight(headerRef);
    // Cards pin just below the pinned title.
    const deckTop = HEADER_TOP + (headerH || 110) + HEADER_GAP;

    return (
        <MotionConfig reducedMotion="user">
            <section id="features" className="relative mt-12 overflow-x-clip pt-16 max-sm:pb-0 sm:pb-16 md:py-32">

                <div
                    className="relative mx-auto max-w-7xl px-4 md:px-6"
                    style={
                        {
                            "--deck-top": `${deckTop}px`,
                            "--header-top": `${HEADER_TOP}px`,
                            "--hdr-ext": `${HEADER_EXT}px`,
                            "--hdr-gap": `${HEADER_GAP}px`,
                            "--card-h": `${CARD_H}px`,
                        } as CSSProperties
                    }
                >
                    {/* On mobile the title pins with the card deck and releases with it */}
                    <div className="mb-10 text-center max-sm:pointer-events-none max-sm:sticky max-sm:top-[var(--header-top)] max-sm:mb-0 max-sm:pb-[var(--hdr-ext)] md:text-left">
                    <div ref={headerRef} className="pointer-events-auto space-y-2">
                        <motion.h2
                            className="text-4xl font-semibold sm:text-5xl md:text-6xl lg:text-7xl"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.55, ease }}
                        >
                            <span className="text-white/80">Why Choose </span>
                            <span className="text-accent">Us</span>
                        </motion.h2>
                        <motion.p
                            className="mx-auto max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base md:mx-0 md:text-xl"
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: 0.1, ease }}
                        >
                            At Trawerse, <strong className="font-semibold text-white/80">uncompromising quality</strong> and{" "}
                            <strong className="font-semibold text-white/80">ironclad security</strong> aren&apos;t promises. They&apos;re our{" "}
                            <strong className="font-semibold text-white/80">baseline</strong>.
                        </motion.p>
                    </div>
                    </div>

                    {/* Mobile: a sticky stack (each card slides over the last); sm+: bento grid */}
                    <div ref={stackRef} className="flex flex-col gap-4 max-sm:mt-[calc(var(--hdr-gap)-var(--hdr-ext))] sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-6">
                        <FeatureCard
                            index={0}
                            {...stack}
                            className="sm:col-span-2 lg:col-span-2"
                            title="Pixel-Perfect"
                            description="Every pixel matters. We craft designs with meticulous attention to detail."
                        >
                            <PixelPerfectVisual />
                        </FeatureCard>

                        <FeatureCard
                            index={1}
                            {...stack}
                            className="lg:col-span-2"
                            title="Security-Driven Development"
                            description="Secure, robust systems, built that way from the ground up."
                        >
                            <SecurityVisual />
                        </FeatureCard>

                        <FeatureCard
                            index={2}
                            {...stack}
                            className="lg:col-span-2"
                            title="Feature-Rich & Scalable"
                            description="Built to perform today and grow with your vision tomorrow."
                        >
                            <ScalableVisual />
                        </FeatureCard>

                        <FeatureCard
                            index={3}
                            {...stack}
                            className="sm:col-span-2 lg:col-span-3"
                            title="Any Project. Any Scale"
                            description="From mobile apps & scalable SaaS to enterprise cybersecurity, custom ERPs, CRMs & software, we build anything you envision."
                        >
                            <AnyProjectVisual />
                        </FeatureCard>

                        <FeatureCard
                            index={4}
                            {...stack}
                            className="sm:col-span-2 lg:col-span-3"
                            title="Always On Time"
                            description="Deadlines aren't optional here. We deliver on time, without cutting corners."
                        >
                            <OnTimeVisual />
                        </FeatureCard>

                        {/* Mobile only: room for the last card to pin before the stack releases */}
                        <div aria-hidden className="h-[18vh] shrink-0 sm:hidden" />
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
