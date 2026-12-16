"use client";
import React, { memo } from "react";
import type { ComponentProps, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { InstagramLogo as InstagramIcon, LinkedinLogo as LinkedinIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: "Company",
    links: [
      { title: "About", href: "/about" },
      { title: "Services", href: "/services" },
      { title: "Blog", href: "/blog" },
      { title: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Services",
    links: [
      { title: "Web Development", href: "/services/web-development" },
      { title: "Mobile Apps", href: "/services/mobile-app-development" },
      { title: "SaaS Development", href: "/services/saas-development" },
      { title: "Startup MVPs", href: "/services/startup-mvp-development" },
      { title: "UI/UX Design", href: "/services/ui-ux-design" },
      { title: "Custom Software", href: "/services/custom-software-development" },
    ],
  },
  {
    label: "Resources",
    links: [
      { title: "FAQ", href: "/faq" },
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
    ],
  },
  {
    label: "Social Links",
    links: [
      { title: "Instagram", href: "https://instagram.com/trawerse.dev", icon: InstagramIcon },
      { title: "LinkedIn", href: "https://www.linkedin.com/company/trawerse-dev/", icon: LinkedinIcon },
    ],
  },
];

const Footer = memo(function Footer() {
  return (
    <footer className="relative w-full flex flex-col items-center justify-center rounded-t-4xl md:rounded-t-6xl border-t bg-black px-6 py-12 lg:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] pointer-events-none rounded-t-4xl md:rounded-t-6xl" />
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <div className="relative grid w-full max-w-7xl mx-auto gap-8 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer className="space-y-4 flex flex-col items-center xl:items-start">
          <Image
            src="/trawerse.svg"
            alt="Trawerse Logo"
            width={120}
            height={24}
            className="h-6 w-auto"
            style={{ width: "auto" }}
          />
          <p className="text-muted-foreground  text-sm md:mt-0 text-center xl:text-left">
            © {new Date().getFullYear()} Trawerse. All rights reserved.
          </p>
          <a
            href="https://abdulshahid.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-base text-muted-foreground pt-4 border-t border-white/5 hover:text-white transition-colors group cursor-pointer"
          >
            <span>Crafted by</span>
            <span className="font-semibold text-white text-lg group-hover:text-accent transition-colors">
              Abdul Shahid
            </span>
            <Image
              src="/sign.png"
              alt="Abdul Shahid Signature"
              width={120}
              height={32}
              className="h-8 w-auto ml-1 group-hover:opacity-90 transition-opacity"
              style={{ width: "auto" }}
            />
          </a>
        </AnimatedContainer>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h3 className="text-xs">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                  {section.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <li key={link.title}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-foreground inline-flex items-center transition-all duration-300"
                          >
                            {link.icon && <link.icon className="me-1 size-4" />}
                            {link.title}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="hover:text-foreground inline-flex items-center transition-all duration-300"
                          >
                            {link.icon && <link.icon className="me-1 size-4" />}
                            {link.title}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  );
});

export { Footer };
export default Footer;

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>["className"];
  children: ReactNode;
};

function AnimatedContainer({
  className,
  delay = 0.1,
  children,
}: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return children;
  }

  return (
    <motion.div
      initial={{ translateY: -8, opacity: 0 }}
      whileInView={{ translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
