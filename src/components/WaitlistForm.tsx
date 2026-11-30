"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WAITLIST_JOINED_EVENT } from "@/lib/events";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

const MESSAGES = {
  empty: "Enter your email to join the waitlist.",
  invalid: "That email doesn’t look quite right. Check it and try again.",
  network: "Couldn’t reach the waitlist. Check your connection and try again.",
  server: "Couldn’t save your email just now. Please try again in a minute.",
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [wantsDesktop, setWantsDesktop] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSuccess) successRef.current?.focus();
  }, [isSuccess]);

  const fail = (message: string) => {
    setError(message);
    inputRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    if (!trimmed) return fail(MESSAGES.empty);
    if (trimmed.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(trimmed)) {
      return fail(MESSAGES.invalid);
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          wantsDesktop,
          trap: honeypotRef.current?.value ?? "",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return fail(typeof data.error === "string" ? data.error : MESSAGES.server);
      }
      setIsSuccess(true);
      window.dispatchEvent(new Event(WAITLIST_JOINED_EVENT));
    } catch {
      fail(MESSAGES.network);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <p
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="enter text-lead text-secondary outline-none"
      >
        You&rsquo;re on the list. We&rsquo;ll email you when Coinote is ready.
      </p>
    );
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 text-left">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          ref={inputRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          maxLength={MAX_EMAIL_LENGTH}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "waitlist-error" : undefined}
          disabled={isLoading}
          className={`w-full rounded-lg border bg-surface px-4 py-3.5 text-body text-primary placeholder:text-tertiary transition-colors focus:border-accent disabled:opacity-70 ${
            error ? "border-accent" : "border-input-border"
          } ${focusRing}`}
        />

        {/* Spam trap: invisible to people, filled in by bots. The name is deliberately
            one that browsers and password managers don't autofill. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input ref={honeypotRef} type="text" name="cn_trap" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <label className="group flex min-h-11 cursor-pointer select-none items-center gap-3 self-start text-label text-tertiary">
          <span className="relative inline-flex h-[18px] w-[18px] shrink-0">
            <input
              type="checkbox"
              name="wantsDesktop"
              checked={wantsDesktop}
              onChange={(e) => setWantsDesktop(e.target.checked)}
              disabled={isLoading}
              className={`peer h-[18px] w-[18px] cursor-pointer appearance-none rounded-[5px] border border-input-border bg-surface transition-colors checked:border-accent checked:bg-accent group-hover:border-tertiary ${focusRing}`}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute inset-0 m-auto h-3 w-3 text-background opacity-0 transition-opacity peer-checked:opacity-100"
            >
              <path
                d="M3.5 8.5l3 3 6-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="transition-colors group-hover:text-secondary">
            I&rsquo;d use Coinote on desktop.
          </span>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full rounded-lg bg-accent px-4 py-3.5 text-body font-medium text-background transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-accent-hover active:scale-[0.96] active:duration-[90ms] disabled:cursor-not-allowed disabled:opacity-70 disabled:active:scale-100 motion-reduce:transition-colors motion-reduce:active:scale-100 ${focusRing}`}
        >
          {isLoading ? "Joining…" : "Join the waitlist"}
        </button>
      </form>

      {/* Always mounted so screen readers announce changes. */}
      <p id="waitlist-error" aria-live="polite" className={`text-label text-primary ${error ? "mt-3" : ""}`}>
        {error}
      </p>

      <p className="mt-4 text-center text-fine text-tertiary">No spam. Just the beta invite and the launch.</p>
    </div>
  );
}
