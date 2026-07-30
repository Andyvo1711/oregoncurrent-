"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="border-y border-border bg-surface-muted">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="rule-clay mx-auto" aria-hidden="true" />
          <h2 className="mt-5 font-headline text-3xl text-forest-dark md:text-4xl">
            The Current, Every Morning
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary md:text-base">
            A thoughtful selection of Oregon news, community stories, travel ideas, food, and
            culture delivered to your inbox.
          </p>

          {submitted ? (
            <p className="mt-8 text-sm font-medium text-forest" role="status">
              You&apos;re on the list. Welcome to Oregon Current.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full max-w-sm border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary focus:border-forest focus:outline-none sm:w-72"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 bg-forest px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-forest-dark"
              >
                Subscribe
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          )}

          <p className="mt-4 text-xs text-text-secondary">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
