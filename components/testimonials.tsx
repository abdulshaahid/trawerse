import { Star } from "@phosphor-icons/react/dist/ssr";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React, { memo, useMemo } from "react";

interface Review {
  body: string;
  rating: number;
}

const reviews: Review[] = [
  {
    body: "Trawerse built our website with world-class UI and UX. Every interaction feels smooth and thoughtful — easily one of the best design teams we've worked with.",
    rating: 5,
  },
  {
    body: "The platform they developed for us is secure, fast, and beautifully designed. You can see the perfection in every small detail.",
    rating: 4,
  },
  {
    body: "Trawerse gave us a feature-packed system that can easily handle high traffic without breaking a sweat. The performance is incredible.",
    rating: 5,
  },
  {
    body: "What impressed us most was their support. Even after delivery, the team responded instantly and helped us fine-tune everything perfectly.",
    rating: 3,
  },
  {
    body: "Highly secure, lightning fast, and visually perfect — Trawerse proved they can handle complex systems without compromising design quality.",
    rating: 5,
  },
  {
    body: "Our app now feels premium and user-friendly. Trawerse’s design and support quality easily beat every other agency we’ve tried.",
    rating: 4,
  },
];

const ReviewCard = memo(({ body, rating }: Review) => {
  return (
    <figure
      className={cn(
        "relative w-64 sm:w-80 cursor-pointer overflow-hidden rounded-xl bg-[#161616] p-3 sm:p-4",
        "transition-all duration-300"
      )}
    >
      <div className="flex gap-1 mb-1.5 sm:mb-2">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            weight="duotone"
            className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400"
          />
        ))}
      </div>
      <blockquote className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-white/80">
        {body}
      </blockquote>
    </figure>
  );
});

export function Testimonials() {
  const firstRow = useMemo(() => reviews.slice(0, 2), []);
  const secondRow = useMemo(() => reviews.slice(2, 4), []);
  const thirdRow = useMemo(() => reviews.slice(4, 6), []);

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden w-full">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-3 sm:px-4 md:px-6 mb-10 space-y-2 text-center md:text-left">
        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold overflow-hidden"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.2,
          }}
        >
          <span className="bg-white/80 bg-clip-text text-transparent">
            Built with passion.{" "}
          </span>
          <span className="text-accent">Loved by clients.</span>
        </motion.h2>
        <motion.p
          className="text-white/70 text-sm sm:text-base md:text-xl max-w-2xl mx-auto md:mx-0 leading-relaxed"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.4,
          }}
        >
          From <strong className="font-semibold text-white/80">startups to enterprises</strong> — our work speaks through the <strong className="font-semibold text-white/80">people who use it</strong>. Here&apos;s what they say about <strong className="font-semibold text-white/80">partnering with Trawerse</strong>.
        </motion.p>
      </div>

      {/* Testimonials Marquee - Full Width */}
      <motion.div
        className="relative flex flex-col items-center justify-center gap-1 sm:gap-4 overflow-hidden w-full"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.6,
        }}
      >
        <Marquee pauseOnHover className="[--duration:25s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.body} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:25s]">
          {secondRow.map((review) => (
            <ReviewCard key={review.body} {...review} />
          ))}
        </Marquee>
        {/* Third row - visible only on mobile */}
        <Marquee pauseOnHover className="[--duration:25s] sm:hidden">
          {thirdRow.map((review) => (
            <ReviewCard key={review.body} {...review} />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}

export default Testimonials;
