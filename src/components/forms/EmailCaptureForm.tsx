"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";

interface EmailCaptureFormProps {
  id: string;
  placeholder?: string;
  buttonLabel: string;
  contextLabel: string;
  variant?: "primary" | "outline-accent";
}

/**
 * Reusable accessible waitlist / notify email capture form.
 * Posts JSON to NEXT_PUBLIC_WAITLIST_ENDPOINT when configured; otherwise
 * validates and stores confirmation state locally with an honest preview note.
 */
export function EmailCaptureForm({
  id,
  placeholder = "you@domain.com",
  buttonLabel,
  contextLabel,
  variant = "primary",
}: EmailCaptureFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;
    if (!endpoint) {
      setStatus("done");
      setMessage(
        `Preview mode: "${trimmed}" recorded locally for ${contextLabel}. Wire NEXT_PUBLIC_WAITLIST_ENDPOINT to persist signups.`,
      );
      setEmail("");
      return;
    }

    setStatus("submitting");
    setMessage(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, list: contextLabel }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      setMessage(`You are on the list for ${contextLabel}.`);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Could not submit right now. Please try again in a moment.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address for {contextLabel}
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setMessage(null);
            }
          }}
          placeholder={placeholder}
          className="h-11 flex-1 rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[#07080B]/90 px-4 text-[14px] text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none"
        />
        <Button
          type="submit"
          variant={variant}
          size="md"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Saving..." : buttonLabel}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {message && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`flex items-start gap-2 text-[12px] leading-relaxed ${
            status === "error" ? "text-red-300" : "text-[var(--status-live)]"
          }`}
        >
          {status === "done" && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
          <span>{message}</span>
        </p>
      )}
    </form>
  );
}
