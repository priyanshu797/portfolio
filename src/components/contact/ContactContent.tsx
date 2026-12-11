"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Send, Download, Check, X } from "lucide-react";
import { profile } from "@/data/profile";
import AnimateIn from "@/components/ui/AnimateIn";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type Status = "idle" | "sending" | "success" | "error";

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.subject.trim()) errors.subject = "Subject is required.";
  if (!form.message.trim()) errors.message = "Message is required.";
  else if (form.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters.";
  return errors;
}

export default function ContactContent() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [emailCopied, setEmailCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("sending");
    // Simulate form submission — replace with actual API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // fallback: do nothing
    }
  };

  return (
    <div className="pt-28 pb-24">
      <div className="container-main">
        {/* Header */}
        <AnimateIn direction="up">
          <p className="section-label mb-4">Contact</p>
          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl text-brown-900 leading-[1.02] mb-6 max-w-2xl">
            Let&apos;s build something
            <br />
            <em
              className="italic"
              style={{
                background: "linear-gradient(135deg, #A87528, #C9A84C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              intelligent.
            </em>
          </h1>
          <p className="text-base text-brown-600 max-w-lg leading-relaxed mb-16">
            Open to opportunities in AI Engineering, Generative AI, LLM applications
            and intelligent software systems.
          </p>
        </AnimateIn>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24">
          {/* Form */}
          <AnimateIn delay={0.15} direction="up">
            <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[11px] tracking-widest uppercase text-brown-900 font-medium mb-2"
                  >
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-400 text-brown-900 text-sm placeholder-brown-600/50 focus:outline-none focus:border-brown-900 transition-colors"
                    style={{ background: "#FFFDF8" }}
                    placeholder="Your name"
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                    required
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1.5 text-[11px] text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[11px] tracking-widest uppercase text-brown-900 font-medium mb-2"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-400 text-brown-900 text-sm placeholder-brown-600/50 focus:outline-none focus:border-brown-900 transition-colors"
                    style={{ background: "#FFFDF8" }}
                    placeholder="your@email.com"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                    required
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1.5 text-[11px] text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-[11px] tracking-widest uppercase text-brown-900 font-medium mb-2"
                  >
                    Subject <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-400 text-brown-900 text-sm placeholder-brown-600/50 focus:outline-none focus:border-brown-900 transition-colors"
                    style={{ background: "#FFFDF8" }}
                    placeholder="What's this about?"
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    aria-invalid={!!errors.subject}
                    required
                  />
                  {errors.subject && (
                    <p id="subject-error" role="alert" className="mt-1.5 text-[11px] text-red-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] tracking-widests uppercase text-brown-900 font-medium mb-2"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-cream-50 border border-cream-400 text-brown-900 text-sm placeholder-brown-600/50 focus:outline-none focus:border-brown-900 transition-colors resize-none"
                    style={{ background: "#FFFDF8" }}
                    placeholder="Tell me about your project or opportunity..."
                    aria-describedby={errors.message ? "message-error" : undefined}
                    aria-invalid={!!errors.message}
                    required
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-1.5 text-[11px] text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={status === "sending" || status === "success"}
                  className="btn-primary w-full justify-center focus-ring disabled:opacity-60 disabled:cursor-not-allowed"
                  whileTap={{ scale: 0.99 }}
                  aria-label="Send message"
                >
                  {status === "sending" ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-cream-200/40 border-t-cream-100 rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : status === "success" ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      Message sent!
                    </>
                  ) : (
                    <>
                      <Send size={14} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>

            {/* Success toast */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="mt-5 p-4 border border-green-200 bg-green-50 flex items-start gap-3"
                  role="status"
                  aria-live="polite"
                >
                  <Check size={14} className="text-green-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm text-green-800">
                    Your message was sent. I&apos;ll get back to you soon!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </AnimateIn>

          {/* Contact info */}
          <AnimateIn delay={0.25} direction="up">
            <div className="space-y-10">
              {/* Social links */}
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-brown-600 font-medium mb-5">
                  Connect
                </p>
                <div className="space-y-4">
                  {/* Email with copy */}
                  <div className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 flex items-center justify-center border border-cream-400"
                      style={{ background: "#FFFDF8" }}
                      aria-hidden="true"
                    >
                      <Mail size={14} className="text-brown-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] tracking-widest uppercase text-brown-600 mb-0.5">Email</p>
                      <p className="text-sm text-brown-900">{profile.email}</p>
                    </div>
                    <button
                      onClick={copyEmail}
                      className="text-[10px] tracking-widests uppercase text-brown-600 hover:text-brown-900 border border-cream-400 px-3 py-1.5 transition-colors focus-ring"
                      aria-label={emailCopied ? "Email copied" : "Copy email address"}
                    >
                      {emailCopied ? (
                        <span className="flex items-center gap-1 text-green-600">
                          <Check size={10} aria-hidden="true" />
                          Copied
                        </span>
                      ) : (
                        "Copy"
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group focus-ring"
                    aria-label="GitHub profile (opens in new tab)"
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center border border-cream-400 group-hover:border-brown-900 transition-colors"
                      style={{ background: "#FFFDF8" }}
                      aria-hidden="true"
                    >
                      <Github size={14} className="text-brown-600" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widests uppercase text-brown-600 mb-0.5">GitHub</p>
                      <p className="text-sm text-brown-900 group-hover:text-gold-600 transition-colors">
                        @priyanshu-shukla
                      </p>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group focus-ring"
                    aria-label="LinkedIn profile (opens in new tab)"
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center border border-cream-400 group-hover:border-brown-900 transition-colors"
                      style={{ background: "#FFFDF8" }}
                      aria-hidden="true"
                    >
                      <Linkedin size={14} className="text-brown-600" />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-widests uppercase text-brown-600 mb-0.5">LinkedIn</p>
                      <p className="text-sm text-brown-900 group-hover:text-gold-600 transition-colors">
                        Priyanshu Shukla
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Resume */}
              <div className="pt-8 border-t border-cream-400">
                <p className="text-[10px] tracking-[0.2em] uppercase text-brown-600 font-medium mb-5">
                  Resume
                </p>
                <a
                  href={profile.resumeUrl}
                  download
                  className="btn-primary focus-ring inline-flex"
                  aria-label="Download CV PDF"
                >
                  <Download size={13} aria-hidden="true" />
                  Download CV
                </a>
                <p className="mt-3 text-[11px] text-brown-600">
                  PDF · Available for immediate download
                </p>
              </div>

              {/* Note */}
              <div className="p-5 border border-cream-400" style={{ background: "#FFFDF8" }}>
                <p className="text-sm text-brown-600 leading-relaxed">
                  Currently available for AI Engineering roles, freelance projects,
                  and collaborations on intelligent systems.
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                  <p className="text-[11px] tracking-wide text-brown-600">
                    {profile.availability}
                  </p>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </div>
  );
}
