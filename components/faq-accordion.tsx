"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 shadow-lg ${
              isOpen
                ? "bg-white/[0.07] border-accent/40 shadow-[0_0_20px_rgba(16,185,129,0.06)]"
                : "bg-white/[0.04] border-white/5 hover:bg-white/[0.08] hover:border-white/10"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between px-6 py-4 text-left cursor-pointer transition-colors"
              aria-expanded={isOpen}
            >
              <span className={`text-sm md:text-base font-medium pr-4 transition-colors ${isOpen ? "text-white font-semibold" : "text-white/90"}`}>
                {item.question}
              </span>
              <span
                className={`transition-all duration-300 flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border ${
                  isOpen
                    ? "rotate-45 bg-accent text-black border-accent"
                    : "text-muted-foreground border-white/10 bg-white/[0.03]"
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: {
                      height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.2, delay: 0.05 },
                    },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.1 },
                    },
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 pt-1 border-t border-white/[0.04]">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
