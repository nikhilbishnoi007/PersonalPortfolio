"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Mail, Send } from "lucide-react";
import type { ComponentType, FormEvent, SVGProps } from "react";
import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { site, type SocialLink } from "@/data/site";
import { cn } from "@/lib/cn";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const socialIcons: Record<
  SocialLink["name"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please share a short message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      aria-label="Contact Nikhil Sinwar"
      className="mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="06 / Contact"
            title="Let’s build something resilient."
            description="Open to backend engineering internships, full-stack collaborations, and Flutter app builds. Drop a message or reach out directly."
          />

          <Reveal delay={0.15} className="mt-8 flex flex-col gap-3.5">
            {site.socials.map((social) => {
              const Icon = socialIcons[social.name];
              return (
                <MagneticButton
                  key={social.name}
                  variant="ghost"
                  href={social.href}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={social.name === "Email" ? undefined : "noopener noreferrer"}
                  ariaLabel={`${social.name}: ${social.handle}`}
                  className="w-full justify-between rounded-2xl px-5 py-3.5"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-4 text-aurora-cyan" aria-hidden />
                    <span className="font-heading text-sm font-semibold">
                      {social.name}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {social.handle}
                  </span>
                </MagneticButton>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <GlassCard accent="violet" tilt={false} className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="contact-success"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.5, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full border border-aurora-cyan/50 bg-aurora-cyan/15 text-aurora-cyan shadow-[0_0_28px_rgba(34,211,238,0.35)]"
                  >
                    <CheckCircle2 className="size-8" aria-hidden />
                  </motion.div>
                  <h3 className="mt-5 font-heading text-2xl font-semibold text-foreground">
                    Message received!
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                    Thanks for reaching out. Your note has been validated and queued—I&apos;ll
                    get back to you soon.
                  </p>
                  <MagneticButton
                    variant="ghost"
                    onClick={() => setSubmitted(false)}
                    className="mt-6"
                  >
                    Send Another Message
                  </MagneticButton>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your name"
                      className={cn(
                        "mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan",
                        errors.name
                          ? "border-aurora-magenta/70"
                          : "border-glass-border"
                      )}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 font-mono text-xs text-aurora-magenta"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@example.com"
                      className={cn(
                        "mt-2 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan",
                        errors.email
                          ? "border-aurora-magenta/70"
                          : "border-glass-border"
                      )}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 font-mono text-xs text-aurora-magenta"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Tell me about your project, role, or idea..."
                      className={cn(
                        "mt-2 w-full resize-none rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-cyan",
                        errors.message
                          ? "border-aurora-magenta/70"
                          : "border-glass-border"
                      )}
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 font-mono text-xs text-aurora-magenta"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                    Send Message
                    <Send className="size-4" aria-hidden />
                  </MagneticButton>
                </motion.form>
              )}
            </AnimatePresence>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
