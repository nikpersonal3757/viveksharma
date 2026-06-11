"use client";

import { useState } from "react";
import { Gift, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FORM_WEBHOOK } from "@/lib/forms";
import { siteConfig } from "@/lib/site-config";

const resources = [
  { id: "7-ways-exam-stress", label: "7 Ways Students Can Reduce Exam Stress (PDF)" },
  { id: "study-planner", label: "Free Study Planner (printable)" },
  { id: "parent-guide", label: "Parent Guide — supporting without pressure" },
];

export function LeadMagnetSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const fd = new FormData(e.currentTarget);
    const embed = {
      title: "🎁 Lead magnet request",
      color: 581_4783,
      fields: [
        { name: "Name", value: String(fd.get("lm_name")), inline: true },
        { name: "Email", value: String(fd.get("lm_email")), inline: true },
        { name: "Resource", value: String(fd.get("resource")), inline: false },
      ],
      footer: { text: siteConfig.url },
      timestamp: new Date().toISOString(),
    };
    try {
      await fetch(FORM_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] }),
      });
      setStatus("done");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch {
      alert(`Could not submit — email ${siteConfig.email}`);
      setStatus("idle");
    }
  }

  return (
    <section className="relative overflow-hidden bg-deep-navy py-24 text-cream">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,122,51,0.12),transparent_45%)]" />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mx-auto grid max-w-5xl gap-12 rounded-[2rem] border border-white/10 bg-white/[0.03] p-10 backdrop-blur-md lg:grid-cols-2 lg:p-14">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold">
              <Gift className="h-4 w-4" /> Lead magnet library
            </div>
            <h2 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
              Practical tools for students & parents — free when you join the desk list.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/75">
              Use these guides to calm exams, organise revision, and speak about pressure without shutting young people down.
              You&apos;ll also hear first when new cohorts, webinars, and book bonuses go live — never spammy.
            </p>
            <ul className="mt-8 space-y-3 text-cream/80">
              {resources.map((r) => (
                <li key={r.id} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {r.label}
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-5 rounded-3xl border border-white/10 bg-deep-navy/80 p-8 shadow-xl">
            <div className="space-y-2">
              <label className="text-sm font-medium text-cream/90">Name</label>
              <Input name="lm_name" required placeholder="Your name" className="bg-black/40" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-cream/90">Email</label>
              <Input name="lm_email" type="email" required placeholder="you@email.com" className="bg-black/40" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-cream/90">Choose a starter resource</label>
              <select
                name="resource"
                required
                className="flex h-12 w-full cursor-pointer rounded-md border border-gold/30 bg-black/40 px-4 py-2 text-sm text-cream focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
              >
                {resources.map((r) => (
                  <option key={r.id} value={r.label}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-cream/55">
              Team note: hook delivery can be wired to email automation (Mailchimp, ConvertKit, etc.). Until then, webhook captures intent for manual fulfilment.
            </p>
            <Button type="submit" variant="gold" size="lg" disabled={status === "loading" || status === "done"} className="py-6">
              {status === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending…
                </>
              ) : status === "done" ? (
                <>
                  <CheckCircle2 className="mr-2 h-5 w-5" /> Request logged — check inbox shortly
                </>
              ) : (
                "Send my resource pack"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
