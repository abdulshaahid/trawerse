"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "@phosphor-icons/react";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "What services does Trawerse offer?",
    answer:
      "Trawerse offers comprehensive full-stack development services across mobile apps (iOS & Android), SaaS platforms, custom ERP & CRM systems, security audits, technical consultation, headless CMS, e-commerce, custom enterprise software, and modern web applications. We handle everything from architecture and UI/UX design through to deployment, security testing, and scaling.",
  },
  {
    question: "How much does it cost to build software, an app, or an ERP/CRM system with Trawerse?",
    answer:
      "Project costs vary depending on complexity, features, integrations, and timeline. We provide detailed, transparent estimates after understanding your requirements during a free consultation call.",
  },
  {
    question: "How long does it take to build an app, SaaS, or custom software system?",
    answer:
      "Timelines depend on the scope of the project. A high-performance web platform typically takes 3-5 weeks, a mobile app 6-12 weeks, and a full SaaS, ERP, or custom software system 2-4 months. We also offer rapid MVP sprints in as little as 4 weeks to help startups validate and launch quickly.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We use modern, battle-tested technologies including Next.js, React, TypeScript, Node.js, Python, Django, React Native, PostgreSQL, MongoDB, Redis, Docker, AWS, and Vercel. We choose the best technology stack for each project based on your scalability needs, security, and business workflows.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Absolutely! We love working with startups and have a dedicated MVP development service designed specifically for early-stage companies. We understand the importance of speed, budget efficiency, and product-market fit. Many of our startup clients have gone on to raise significant funding after launching their MVPs with us.",
  },
  {
    question: "Can you redesign or modernize an existing system or app?",
    answer:
      "Yes, we frequently help businesses redesign, refactor, and modernize existing software, ERPs, CRMs, and web platforms. Whether it's a visual overhaul, database optimization, or migrating to a modern tech stack, we evaluate your architecture and execute seamless upgrades.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes, we offer ongoing maintenance and support packages for all projects we deliver. This includes bug fixes, security updates, performance monitoring, and feature enhancements. We believe in long-term partnerships and want to ensure your product continues to perform at its best.",
  },
  {
    question: "What is your development process?",
    answer:
      "Our development process follows an agile methodology with five key phases: Discovery & Strategy (understanding your needs), Design (UI/UX wireframes and prototypes), Development (building the product in sprints), Testing & QA (thorough quality assurance), and Launch & Support (deployment and ongoing maintenance). We maintain transparent communication throughout with regular updates and demos.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes, we are happy to sign Non-Disclosure Agreements before discussing any project details. We take confidentiality seriously and respect the intellectual property of all our clients. Just let us know during your initial inquiry, and we'll send over our NDA for review.",
  },
  {
    question: "How do I get started with Trawerse?",
    answer:
      "Getting started is easy! Simply fill out our contact form or email us at hello@trawerse.com with a brief description of your project. We'll schedule a free 30-minute consultation call to discuss your requirements, answer any questions, and provide a preliminary estimate. No commitment required.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 w-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white/80 tracking-tight">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base md:text-lg mt-3 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our <strong className="font-semibold text-white/80">services</strong>, <strong className="font-semibold text-white/80">development process</strong>, and <strong className="font-semibold text-white/80">transparent pricing</strong>.
          </p>
        </div>

        {/* 10 FAQs - Clean Minimal Accordion */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between text-left gap-4 group cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-medium text-white/90 group-hover:text-white transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 ${
                      isOpen
                        ? "rotate-45 text-accent"
                        : "text-white/50 group-hover:text-white"
                    }`}
                  >
                    <Plus className="w-5 h-5" />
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
                          height: { duration: 0.25, ease: "easeOut" },
                          opacity: { duration: 0.2, delay: 0.05 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.2, ease: "easeIn" },
                          opacity: { duration: 0.1 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm sm:text-base text-white/60 leading-relaxed pr-6 sm:pr-10">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
