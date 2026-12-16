"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Envelope as Mail, Phone, MapPin, CircleNotch as Loader2, CheckCircle as CheckCircle2 } from "@phosphor-icons/react";
import { COMPANY } from "@/lib/constants";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      _gotcha: formData.get("_gotcha"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.error || "Failed to send message. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection or contact hello@trawerse.com.");
    }
  };
  return (
    <section
      id="contact"
      className="relative py-20 sm:py-32 overflow-hidden w-full"
    >
      {/* Background gradient blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.03) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
      />

      <div className="relative mx-auto max-w-7xl px-3 sm:px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Title and Info */}
          <div className="space-y-8">
            <motion.div
              className="space-y-4 text-center lg:text-left"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold">
                <span className="bg-gradient-to-b from-gray-200 via-white to-gray-300 bg-clip-text text-transparent">
                  Contact{" "}
                </span>
                <span className="text-accent">Us</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base md:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Let&apos;s turn your <strong className="font-semibold text-white/80">vision into reality</strong>. Whether you&apos;re
                starting from scratch or need to <strong className="font-semibold text-white/80">elevate your existing platform</strong>.
              </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.4,
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#111111]/90 ">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">Email</p>
                  <p className="text-white font-medium">{COMPANY.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#111111]/90 ">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">Phone</p>
                  <p className="text-white font-medium">{COMPANY.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-[#111111]/90 ">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">Location</p>
                  <address className="text-white font-medium not-italic leading-relaxed">
                    {COMPANY.address.building} <br />
                    {COMPANY.address.street} <br />
                    {COMPANY.address.city}, {COMPANY.address.district} <br />
                    {COMPANY.address.state} {COMPANY.address.zip} <br />
                    {COMPANY.address.country}
                  </address>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right side - Contact Form with Glass Effect */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.6,
            }}
          >
            <div className="relative w-full overflow-hidden rounded-3xl bg-[#111111]/90 p-6 shadow-2xl">
              <form onSubmit={handleSubmit} className="relative space-y-4">
                {/* Honeypot field for bot protection */}
                <input
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2.5 rounded-3xl bg-white/[0.05] border border-white/5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="Your name"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2.5 rounded-3xl bg-white/[0.05] border border-white/5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="your.email@example.com"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-2.5 rounded-3xl bg-white/[0.05] border border-white/5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                    placeholder="How can we help?"
                    required
                    disabled={status === "loading"}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-3xl bg-white/[0.05] border border-white/5 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all resize-none"
                    placeholder="Tell us about your project..."
                    required
                    disabled={status === "loading"}
                  />
                </div>

                {status === "error" && (
                  <div className="p-3 rounded-2xl bg-red-500/5 text-red-400 text-xs sm:text-sm">
                    {errorMessage}
                  </div>
                )}

                {status === "success" && (
                  <div className="p-3 rounded-2xl bg-accent/5 text-accent text-xs sm:text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    <span>Thank you! Your inquiry has been sent successfully.</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full px-6 py-3 rounded-3xl bg-accent hover:bg-accent/90 text-black font-semibold flex items-center justify-center gap-2 transition-all group disabled:opacity-70 disabled:cursor-not-allowed"
                  whileHover={status === "loading" ? undefined : { scale: 1.02 }}
                  whileTap={status === "loading" ? undefined : { scale: 0.98 }}
                >
                  {status === "loading" ? (
                    <>
                      <span>Sending...</span>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      Submit
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
