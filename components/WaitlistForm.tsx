"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Status = "idle" | "loading" | "success" | "error" | "invalid";
type Role = "creator" | "customer";

// Pragmatic email check: non-empty local part, a single @, a dotted domain.
// Good enough to catch typos on the client before hitting the backend.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Waitlist capture form.
 *
 * - variant "hero":  inline email + button, no role selection.
 * - variant "final": role radios + email + button, role-specific message
 *   on success.
 *
 * The submit handler is mocked — wire it to your provider (a route handler at
 * app/api/subscribe/route.ts, Resend, Mailchimp, …) where the TODO is marked.
 */
export function WaitlistForm({
  variant = "hero",
  defaultRole = "creator",
}: {
  variant?: "hero" | "final";
  defaultRole?: Role;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>(defaultRole);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Validate on the client before sending anything to the backend.
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    setStatus("loading");
    try {
      // TODO: replace with a real request, e.g.
      // await fetch("/api/subscribe", { method: "POST",
      //   body: JSON.stringify({ email, role: variant === "final" ? role : undefined }) });
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const successMessage =
    variant === "final"
      ? role === "creator"
        ? "You're in! We'll reach out with early creator access before launch."
        : "You're in! We'll let you know the moment we go live."
      : "You're on the list — see you at launch! 🎉";

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto w-full max-w-md">
      {variant === "final" && (
        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          {(
            [
              { value: "creator", label: "I'm here to create" },
              { value: "customer", label: "I'm here to explore" },
            ] as { value: Role; label: string }[]
          ).map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                role === opt.value
                  ? "border-[var(--color-accent-2)] bg-[var(--color-accent-2)]/10 text-[var(--color-fg)]"
                  : "border-[var(--color-border)] text-[var(--color-muted)] hover:border-white/20"
              }`}
            >
              <input
                type="radio"
                name="role"
                value={opt.value}
                checked={role === opt.value}
                onChange={() => setRole(opt.value)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  role === opt.value ? "border-[var(--color-accent-2)]" : "border-white/30"
                }`}
              >
                {role === opt.value && (
                  <span className="h-2 w-2 rounded-full bg-[var(--color-accent-2)]" />
                )}
              </span>
              {opt.label}
            </label>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`waitlist-email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`waitlist-email-${variant}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={email}
          aria-invalid={status === "invalid"}
          aria-describedby={status === "invalid" ? `waitlist-error-${variant}` : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            // Clear the inline error as soon as the user edits the field.
            if (status === "invalid" || status === "error") setStatus("idle");
          }}
          placeholder={variant === "final" ? "your@email.com" : "Enter your email address"}
          className={`flex-1 rounded-full border bg-white/[0.05] px-5 py-3 text-sm text-[var(--color-fg)] outline-none transition focus:bg-white/[0.08] ${
            status === "invalid"
              ? "border-rose-400/70 focus:border-rose-400"
              : "border-white/12 focus:border-[var(--color-accent)]"
          }`}
        />
        <motion.button
          type="submit"
          disabled={status === "loading"}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="shrink-0 rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-2)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-accent)]/20 transition disabled:opacity-60"
        >
          {status === "loading"
            ? "Joining…"
            : variant === "final"
              ? "Reserve My Spot →"
              : "Join the Waitlist →"}
        </motion.button>
      </div>

      <div className="mt-3 min-h-5 text-center text-sm">
        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.p
              key="success"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-emerald-400"
            >
              {successMessage}
            </motion.p>
          )}
          {status === "invalid" && (
            <motion.p
              key="invalid"
              id={`waitlist-error-${variant}`}
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-rose-400"
            >
              Please enter a valid email address.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              key="error"
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-rose-400"
            >
              Something went wrong. Please try again.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
