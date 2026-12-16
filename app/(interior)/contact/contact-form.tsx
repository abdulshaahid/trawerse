"use client";

import { useState } from "react";
import { CircleNotch as Loader2, CheckCircle as CheckCircle2 } from "@phosphor-icons/react";

export function ContactForm() {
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
      subject: "Project Inquiry via Contact Page",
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
        setErrorMessage(data.error || "Failed to send inquiry. Please try again.");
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
    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
      {/* Honeypot field for bot protection */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium mb-2 text-muted-foreground"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={status === "loading"}
            className="w-full bg-white/[0.08] shadow-inner rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/[0.12] transition-all disabled:opacity-50"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium mb-2 text-muted-foreground relative z-10"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            disabled={status === "loading"}
            className="w-full bg-white/[0.08] shadow-inner rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/[0.12] transition-all disabled:opacity-50"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium mb-2 text-muted-foreground relative z-10"
        >
          Tell Us About Your Project *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          disabled={status === "loading"}
          className="w-full bg-white/[0.08] shadow-inner rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/[0.12] transition-all resize-none relative z-10 disabled:opacity-50"
          placeholder="Describe your project, goals, and any specific requirements..."
        />
      </div>

      {status === "error" && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {errorMessage}
        </div>
      )}

      {status === "success" && (
        <div className="p-3.5 rounded-xl bg-accent/10  text-accent text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>Thank you! Your inquiry has been sent successfully. We will respond within 24 hours.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full px-8 py-3.5 rounded-full bg-accent text-black font-semibold text-base hover:shadow-[0_0_30px_rgba(17,174,98,0.3)] transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          <>
            <span>Sending Inquiry...</span>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          </>
        ) : (
          <span>Send Inquiry</span>
        )}
      </button>
    </form>
  );
}
