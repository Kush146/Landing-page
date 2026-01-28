"use client";

import { useState, FormEvent } from "react";

/**
 * Newsletter signup form – prevent default, show success message
 */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center dark:bg-primary/10">
        <span className="material-icons-outlined mb-2 block text-4xl text-primary">
          check_circle
        </span>
        <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Thanks for subscribing!
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          We&apos;ll send you exclusive offers and training tips.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        className="w-full rounded-full border border-slate-200 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        placeholder="Type your email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        aria-label="Email for newsletter"
      />
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-black text-white transition-all duration-200 hover:scale-[1.02] hover:bg-red-700 active:scale-[0.98]"
      >
        Subscribe Now
        <span className="material-icons-outlined">arrow_right_alt</span>
      </button>
    </form>
  );
}
