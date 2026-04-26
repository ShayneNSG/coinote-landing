"use client";

import { useState, FormEvent } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Home() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Please enter your email");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setIsSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[640px] flex flex-col items-center text-center">
        {/* Headline */}
        <h1
          className="font-serif text-[80px] leading-none text-primary animate-fadeInUp"
        >
          Coinote
        </h1>

        {/* Tagline */}
        <p
          className="mt-8 text-[36px] leading-tight text-secondary font-normal animate-fadeInUp"
          style={{ animationDelay: "150ms" }}
        >
          A quiet place for your spending.
        </p>

        {isSuccess ? (
          <p
            className="mt-12 text-[24px] text-secondary font-normal animate-fadeInUp"
            style={{ animationDelay: "300ms" }}
          >
            You&apos;re on the list. Talk soon.
          </p>
        ) : (
          <>
            {/* Coming soon */}
            <p
              className="mt-12 text-[16px] text-tertiary animate-fadeInUp"
              style={{ animationDelay: "300ms" }}
            >
              Coming soon to iPhone. Be the first to know.
            </p>

            {/* Form section */}
            <div
              className="mt-10 w-full max-w-[360px] animate-fadeInUp"
              style={{ animationDelay: "450ms" }}
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3.5 bg-input border border-input-border rounded-lg text-primary placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-4 py-3.5 bg-accent hover:bg-accent-hover text-background font-medium rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Joining..." : "Join the waitlist"}
                </button>
              </form>

              {error && (
                <p className="mt-4 text-red-500 text-[14px]">{error}</p>
              )}

              <p className="mt-6 text-[13px] text-muted">
                No spam. One email when we launch.
              </p>
            </div>
          </>
        )}

        {/* Footer */}
        <footer
          className="mt-[120px] text-[14px] text-muted animate-fadeInUp"
          style={{ animationDelay: "600ms" }}
        >
          Building in public →{" "}
          <a
            href="https://tiktok.com/@ShayneNSG"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
          >
            @ShayneNSG on TikTok
          </a>
        </footer>
      </div>
    </main>
  );
}
