import { generatePageMetadata, JsonLd, faqSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FAQAccordion } from "@/components/faq-accordion";
import { CTASection } from "@/components/cta-section";

const FAQ_ITEMS = [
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

export const metadata = generatePageMetadata({
  title: "FAQ — Frequently Asked Questions About Our Services",
  description:
    "Find answers to common questions about Trawerse's full-stack development, mobile apps, SaaS, ERP, CRM, and custom software services. Learn about our process, pricing, technologies, and more.",
  path: "/faq",
  keywords: [
    "Trawerse FAQ",
    "software development FAQ",
    "app development questions",
    "SaaS development FAQ",
    "ERP and CRM development FAQ",
    "custom software development cost",
    "hire software developers",
  ],
});

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <JsonLd data={faqSchema(FAQ_ITEMS)} />
      <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} />

      <header className="mb-12">
        <p className="text-accent text-sm font-medium uppercase tracking-wider mb-4">
          FAQ
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
          Frequently Asked{" "}
          <span className="gradient-text">Questions</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Whether you're considering working with us for the first time or need
          more details about our services, you'll find answers to the most
          common questions below. Can't find what you're looking for?{" "}
          <a href="/contact" className="text-accent hover:underline">
            Contact us directly
          </a>
          .
        </p>
      </header>

      <FAQAccordion items={FAQ_ITEMS} />

      <CTASection
        headline="Still Have Questions?"
        description="We're always happy to help. Reach out for a free, no-obligation consultation."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "View Services", href: "/services" }}
      />
    </div>
  );
}
