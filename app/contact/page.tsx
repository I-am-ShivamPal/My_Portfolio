"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { ConnectionNetworkVisual } from "@/src/components/dashboard/ContactVisuals";
import { DashboardShell } from "@/src/components/dashboard/DashboardShell";
import { GithubIcon, LinkedinIcon } from "@/src/components/ui/SocialIcons";
import { CONTACT_INFO } from "@/src/data/contact";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_FORM: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter at least 2 characters.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export default function ContactPage() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "ready" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "ready") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setStatus("error");
      setStatusMessage("Could not copy email automatically from this browser.");
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `To: ${CONTACT_INFO.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 1800);
    } catch {
      setStatus("error");
      setStatusMessage("Clipboard copy failed. Please copy your message text directly.");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields before continuing.");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setStatusMessage("");

    const mailtoHref = buildMailtoHref();

    window.setTimeout(() => {
      try {
        window.location.href = mailtoHref;
        setStatus("ready");
        setStatusMessage(
          "No backend mail service is configured yet — your default email app has been triggered with this pre-filled draft."
        );
      } catch {
        setStatus("error");
        setStatusMessage(
          "Could not launch an email client automatically. Use Copy Draft or email directly."
        );
      }
    }, 220);
  };

  return (
    <DashboardShell variant="contact">
      <motion.div
        className="contact-column"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <header className="contact-header">
          <div className="contact-title-block">
            <p className="eyebrow">LET&apos;S CONNECT</p>
            <h1>Have a project in mind?</h1>
            <p className="contact-intro">
              I&apos;m always interested in discussing AI/ML projects,
              intelligent applications, and opportunities to build useful
              technology.
            </p>
          </div>

          <div className="archive-meta-badges">
            <div className="archive-status-pill">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>{CONTACT_INFO.statusLabel}</span>
            </div>
          </div>
        </header>

        <div className="contact-grid">
          <motion.section
            className="contact-panel contact-info-panel"
            aria-label="Contact information"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="contact-panel-head">
              <div className="section-heading">
                <span className="section-dot" />
                <h2>Direct Channels</h2>
              </div>
              {CONTACT_INFO.emailIsPlaceholder && (
                <span className="placeholder-badge">Editable</span>
              )}
            </div>

            <div className="contact-channels-list">
              <div className="contact-channel-card">
                <div className="contact-channel-icon">
                  <Mail size={16} aria-hidden="true" />
                </div>
                <div className="contact-channel-meta">
                  <span>Email</span>
                  <a href={`mailto:${CONTACT_INFO.email}`}>
                    {CONTACT_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-mini-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a
                className="contact-channel-card interactive"
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-channel-icon">
                  <LinkedinIcon size={16} />
                </div>
                <div className="contact-channel-meta">
                  <span>LinkedIn</span>
                  <strong>{CONTACT_INFO.linkedinLabel}</strong>
                </div>
                <ArrowUpRight
                  size={15}
                  className="contact-channel-arrow"
                  aria-hidden="true"
                />
              </a>

              <a
                className="contact-channel-card interactive"
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-channel-icon">
                  <GithubIcon size={16} />
                </div>
                <div className="contact-channel-meta">
                  <span>GitHub</span>
                  <strong>{CONTACT_INFO.githubLabel}</strong>
                </div>
                <ArrowUpRight
                  size={15}
                  className="contact-channel-arrow"
                  aria-hidden="true"
                />
              </a>

              {CONTACT_INFO.location && (
                <div className="contact-channel-card">
                  <div className="contact-channel-icon">
                    <MapPin size={16} aria-hidden="true" />
                  </div>
                  <div className="contact-channel-meta">
                    <span>Location</span>
                    <strong>{CONTACT_INFO.location}</strong>
                  </div>
                </div>
              )}
            </div>

            <ConnectionNetworkVisual reducedMotion={shouldReduceMotion} />
          </motion.section>

          <motion.section
            className="contact-panel contact-form-panel"
            aria-label="Send a message"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.28, delay: 0.09, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <div className="contact-panel-head">
              <div className="section-heading">
                <span className="section-dot" />
                <h2>Compose Message</h2>
              </div>
              <span className="contact-form-mode">Mailto Draft</span>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) =>
                      handleFieldChange("name", event.target.value)
                    }
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                  />
                  {errors.name && (
                    <span className="field-error" id="contact-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) =>
                      handleFieldChange("email", event.target.value)
                    }
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                  />
                  {errors.email && (
                    <span className="field-error" id="contact-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) =>
                    handleFieldChange("subject", event.target.value)
                  }
                  placeholder="AI/ML project collaboration or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                />
                {errors.subject && (
                  <span className="field-error" id="contact-subject-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  value={values.message}
                  onChange={(event) =>
                    handleFieldChange("message", event.target.value)
                  }
                  placeholder="Share context about your project, goals, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                />
                {errors.message && (
                  <span className="field-error" id="contact-message-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {status !== "idle" && status !== "submitting" && (
                <div
                  className={`contact-feedback ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {status === "ready" ? (
                    <CheckCircle2 size={14} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={14} aria-hidden="true" />
                  )}
                  <span>{statusMessage}</span>
                  {status === "ready" && (
                    <button
                      type="button"
                      className="contact-copy-draft-btn"
                      onClick={handleCopyDraft}
                    >
                      {copiedDraft ? "Copied" : "Copy Draft"}
                    </button>
                  )}
                </div>
              )}

              <div className="contact-submit-row">
                <motion.button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={status === "submitting"}
                  whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2
                        size={14}
                        className="spin-icon"
                        aria-hidden="true"
                      />
                      <span>Preparing Draft...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} aria-hidden="true" />
                      <span>Open Email Draft</span>
                    </>
                  )}
                </motion.button>
                <span className="contact-backend-note">
                  Uses your mail client (backend API not configured)
                </span>
              </div>
            </form>
          </motion.section>
        </div>
      </motion.div>
    </DashboardShell>
  );
}
