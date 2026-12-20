"use client";

import { useState } from "react";
import { PERSONAL_INFO } from "@/data/content";
import { Copy, Check, Mail } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [invalidField, setInvalidField] = useState<
    "name" | "email" | "message" | null
  >(null);

  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setInvalidField("name");
      setStatus("error");
      setFeedback("Enter your name (at least 2 characters).");
      document.getElementById("name")?.focus();
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setInvalidField("email");
      setStatus("error");
      setFeedback("Enter a valid email address like name@example.com.");
      document.getElementById("email")?.focus();
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setInvalidField("message");
      setStatus("error");
      setFeedback("Write a message of at least 10 characters.");
      document.getElementById("message")?.focus();
      return;
    }

    setInvalidField(null);

    if (!formEndpoint) {
      setStatus("error");
      setFeedback(
        `Nothing was sent: this form is not connected yet. Email ${PERSONAL_INFO.socials.email} directly.`
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    const submitUrl =
      formEndpoint.startsWith("http://") || formEndpoint.startsWith("https://")
        ? formEndpoint
        : `https://formspree.io/f/${formEndpoint}`;

    try {
      const res = await fetch(submitUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFeedback("Your message has been sent.");
        setFormData({ name: "", email: "", message: "", honeypot: "" });
      } else {
        const errorData = await res.json().catch(() => null);
        setStatus("error");
        setFeedback(
          errorData?.error || "Submission failed. Email directly instead."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Email directly instead.");
    }
  };

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 0.45 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (window.history.pushState) {
      window.history.pushState(null, "", "#home");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="proof-ground studio-section border-t border-[var(--color-rule)]"
    >
      <div className="container relative z-[var(--z-base)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-xl)] lg:gap-[var(--gap-columns)] items-start">
          {/* Left column: direct contact details */}
          <div className="lg:col-span-5 min-w-0">
            <h2 id="contact-heading" className="mb-[var(--space-md)]">
              Get in touch
            </h2>
            <p className="text-[var(--color-ink-2)] mb-[var(--space-xl)] max-w-[40ch]">
              Write about full-stack engineering, smart contracts, hackathons, or internship roles.
            </p>

            <dl className="m-0 border-t border-[var(--color-mark)]">
              <div className="flex items-center justify-between gap-[var(--space-sm)] py-[var(--space-sm)] border-b border-[var(--color-rule)]">
                <div className="min-w-0">
                  <dt className="text-[length:var(--text-xs)] font-medium text-[var(--color-muted)]">
                    Email
                  </dt>
                  <dd className="m-0 mt-[var(--space-3xs)]">
                    <a
                      href={`mailto:${PERSONAL_INFO.socials.email}`}
                      className="text-[length:var(--text-sm)] font-medium text-[var(--color-ink)] link-editorial break-all"
                    >
                      {PERSONAL_INFO.socials.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[var(--color-rule)] rounded-[var(--radius-card)] bg-[var(--color-paper-hi)] text-[var(--color-ink-2)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-3)] active:translate-y-[1px] shrink-0 cursor-pointer transition-colors duration-[var(--dur-micro)] ease-[var(--ease-out)]"
                >
                  {copied ? (
                    <Check
                      size={16}
                      strokeWidth={1.75}
                      className="text-[var(--color-success)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="py-[var(--space-sm)] border-b border-[var(--color-rule)]">
                <dt className="text-[length:var(--text-xs)] font-medium text-[var(--color-muted)] mb-[var(--space-xs)]">
                  Links
                </dt>
                <dd className="m-0 flex flex-wrap items-center gap-[var(--space-lg)] text-[length:var(--text-sm)] font-medium">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="link-editorial"
                  >
                    GitHub
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="link-editorial"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PERSONAL_INFO.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View or download resume PDF"
                    className="link-editorial"
                  >
                    Resume
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right column: flat obsidian contact form */}
          <div className="lg:col-start-7 lg:col-span-6 min-w-0">
            <form
              onSubmit={handleSubmit}
              data-endpoint={formEndpoint}
              noValidate
              className="bg-[var(--color-paper-hi)] border border-[var(--color-mark)] rounded-[var(--radius-card)] p-[var(--space-lg)] sm:p-[var(--space-xl)] space-y-[var(--space-md)]"
            >
              {/* Honeypot field for bot filtering */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="hp-field">Leave this empty</label>
                <input
                  type="text"
                  id="hp-field"
                  name="hp-field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[var(--space-md)]">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)] mb-[var(--space-2xs)]"
                  >
                    Your name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    aria-invalid={invalidField === "name" ? true : undefined}
                    aria-describedby={invalidField === "name" ? "contact-feedback" : undefined}
                    value={formData.name}
                    onChange={(e) => { setFormData({ ...formData, name: e.target.value }); if (invalidField === "name") setInvalidField(null); }}
                    className="field-studio"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)] mb-[var(--space-2xs)]"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="name@example.com"
                    aria-invalid={invalidField === "email" ? true : undefined}
                    aria-describedby={invalidField === "email" ? "contact-feedback" : undefined}
                    value={formData.email}
                    onChange={(e) => { setFormData({ ...formData, email: e.target.value }); if (invalidField === "email") setInvalidField(null); }}
                    className="field-studio"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)] mb-[var(--space-2xs)]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Share what you are working on or asking about."
                  aria-invalid={invalidField === "message" ? true : undefined}
                  aria-describedby={invalidField === "message" ? "contact-feedback" : undefined}
                  value={formData.message}
                  onChange={(e) => { setFormData({ ...formData, message: e.target.value }); if (invalidField === "message") setInvalidField(null); }}
                  className="field-studio resize-y"
                />
              </div>

              <div
                id="contact-feedback"
                aria-live="polite"
                className="min-h-[1lh] text-[length:var(--text-sm)]"
              >
                {status === "success" && (
                  <p className="text-[var(--color-success)]">{feedback}</p>
                )}
                {status === "error" && (
                  <p className="text-[var(--color-error)]">{feedback}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-[var(--space-md)] pt-[var(--space-xs)]">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-busy={status === "loading" ? true : undefined}
                  className="btn-studio"
                >
                  {status === "loading" ? "Sending..." : "Send message"}
                </button>

                <a
                  href={`mailto:${PERSONAL_INFO.socials.email}?subject=Portfolio%20Inquiry`}
                  className="inline-flex items-center gap-[var(--space-xs)] text-[length:var(--text-sm)] font-medium text-[var(--color-ink-2)] link-editorial"
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Open mail client</span>
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Letter-close footer */}
        <footer className="mt-[var(--space-3xl)] pt-[var(--space-xl)] border-t border-[var(--color-mark)] flex flex-col sm:flex-row sm:items-end justify-between gap-[var(--space-lg)]">
          <div>
            <p className="font-display text-[length:var(--text-xl)] text-[var(--color-ink)] leading-[1.15]">
              Sujal Kumar Kanu
            </p>
            <p className="text-[length:var(--text-sm)] text-[var(--color-muted)] mt-[var(--space-2xs)] num">
              Bengaluru, Karnataka, {new Date().getFullYear()}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[var(--space-lg)] text-[length:var(--text-sm)] text-[var(--color-ink-2)]">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              className="link-editorial"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-editorial"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial"
            >
              Resume
            </a>
            <a
              href="#home"
              onClick={handleBackToTop}
              className="link-editorial"
            >
              Back to top
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
