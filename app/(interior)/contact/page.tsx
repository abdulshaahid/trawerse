import { generatePageMetadata, JsonLd, localBusinessSchema } from "@/lib/seo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { COMPANY } from "@/lib/constants";
import { ContactForm } from "./contact-form";

export const metadata = generatePageMetadata({
  title: "Contact Trawerse — Get a Free Project Consultation",
  description:
    "Get in touch with Trawerse for your next mobile app, SaaS platform, ERP/CRM, custom software, or e-commerce project. Free consultation and project estimate.",
  path: "/contact",
  keywords: [
    "contact Trawerse",
    "software development consultation",
    "app development quote",
    "SaaS development inquiry",
    "ERP and CRM consultation",
    "hire software developers",
  ],
});

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <JsonLd data={localBusinessSchema()} />
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />

      {/* Hero Section */}
      <header className="mb-16 max-w-3xl">
        <p className="text-accent text-sm font-medium uppercase tracking-wider mb-4">
          Contact Us
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold  tracking-tight mb-6">
          Let's Build Something{" "}
          <span className="gradient-text">Amazing Together</span>
        </h1>
        <p className="text-lg text-muted-foreground px-1 leading-relaxed">
          Ready to start your next project? We'd love to hear about your ideas.
          Fill out the form below or reach out directly — we typically respond
          within 24 hours.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-[#0e0e11] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-96 h-96 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)",
              }}
            />
            <h2 className="text-xl font-semibold mb-6 relative z-10">Project Inquiry</h2>
            <ContactForm />
          </div>
        </div>

        {/* Contact Info Sidebar */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0e0e11] border border-white/10 shadow-xl rounded-3xl p-8 relative overflow-hidden">
            <h3 className="text-lg font-semibold mb-4 text-white relative z-10">Direct Contact</h3>
            <div className="space-y-4 relative z-10">
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-4 text-muted-foreground hover:text-white transition-colors group"
              >
                <span className="w-12 h-12 rounded-full bg-white/[0.08] shadow-inner group-hover:bg-white/[0.12] flex items-center justify-center transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <span className="text-[15px] font-medium">{COMPANY.email}</span>
              </a>
            </div>
          </div>

          <div className="bg-[#0e0e11] border border-white/10 shadow-xl rounded-3xl p-8 relative overflow-hidden">
            <h3 className="text-lg font-semibold mb-4 text-white relative z-10">Location</h3>
            <address className="text-[15px] text-muted-foreground leading-relaxed relative z-10 not-italic">
              {COMPANY.address.building} <br />
              {COMPANY.address.street} <br />
              {COMPANY.address.city}, {COMPANY.address.district} <br />
              {COMPANY.address.state} {COMPANY.address.zip} <br />
              {COMPANY.address.country}
            </address>
            <p className="text-sm text-muted-foreground/80 mt-4 leading-relaxed relative z-10">
              We work with clients globally, with a focus on teams across India,
              the Middle East, and North America.
            </p>
          </div>

          <div className="bg-[#0e0e11] border border-white/10 shadow-xl rounded-3xl p-8 relative overflow-hidden">
            <h3 className="text-lg font-semibold mb-4 text-white relative z-10">Connect With Us</h3>
            <div className="space-y-3 relative z-10">
              {[
                { label: "Instagram", href: COMPANY.social.instagram },
                { label: "LinkedIn", href: COMPANY.social.linkedin },
                { label: "Twitter", href: COMPANY.social.twitter },
                { label: "GitHub", href: COMPANY.social.github },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[15px] font-medium text-muted-foreground hover:text-white transition-colors mr-6"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="bg-[#0e0e11] border border-accent/20 shadow-[inset_0_0_40px_rgba(17,174,98,0.1)] rounded-3xl p-8 relative overflow-hidden">
            <h3 className="text-lg font-semibold mb-3 text-accent relative z-10">Quick Response</h3>
            <p className="text-[15px] text-white/80 leading-relaxed relative z-10">
              We typically respond to all inquiries within 24 hours during
              business days. For urgent projects, mention it in your message.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
