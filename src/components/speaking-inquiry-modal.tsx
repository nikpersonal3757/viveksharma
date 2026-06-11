"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle2, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";
import { FORM_WEBHOOK } from "@/lib/forms";

export function SpeakingInquiryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const embed = {
      title: "🎤 Program invite — Vivek Sharma",
      color: 16_758_579,
      fields: [
        { name: "Institution / org", value: String(formData.get("org")), inline: true },
        { name: "Contact name", value: String(formData.get("name")), inline: true },
        { name: "Phone", value: String(formData.get("phone")), inline: true },
        { name: "Email", value: String(formData.get("email") || "—"), inline: true },
        { name: "City", value: String(formData.get("city")), inline: true },
        { name: "Expected audience", value: String(formData.get("audience")), inline: true },
        { name: "Preferred dates", value: String(formData.get("dates")), inline: false },
        { name: "Topic focus", value: String(formData.get("topic")), inline: false },
        { name: "Notes", value: String(formData.get("notes") || "—"), inline: false },
      ],
      timestamp: new Date().toISOString(),
    };
    try {
      await fetch(FORM_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] }),
      });
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2200);
    } catch {
      alert("Something went wrong. Please email " + siteConfig.email);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-label="Close" onClick={onClose} />
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-deep-navy p-6 text-cream shadow-2xl sm:rounded-3xl"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                  <Mic className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-cream">Invite for a Program</h2>
                  <p className="text-sm text-cream/65">
                    Communities, temples, institutions — share your brief and our team will respond.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-cream/70 hover:bg-white/10 hover:text-cream"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">Full name *</label>
                  <Input name="name" placeholder="Your name" required />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">Phone *</label>
                  <Input name="phone" type="tel" placeholder="+91 …" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-medium text-cream/90">Email</label>
                <Input name="email" type="email" placeholder="you@school.edu.in" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">Institution *</label>
                  <Input name="org" placeholder="Temple / organization / trust" required />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">City *</label>
                  <Input name="city" placeholder="City" required />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">Audience size *</label>
                  <Input name="audience" placeholder="e.g. 300 students + parents" required />
                </div>
                <div className="space-y-2">
                  <label className="ml-1 text-sm font-medium text-cream/90">Preferred dates</label>
                  <Input name="dates" placeholder="Flexible / term dates" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-medium text-cream/90">Topic focus *</label>
                <select
                  name="topic"
                  required
                  className="flex h-12 w-full cursor-pointer appearance-none rounded-md border border-gold/30 bg-deep-navy px-4 py-2 text-sm text-cream shadow-sm transition-all focus-within:border-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <option value="Ram Katha">Ram Katha</option>
                  <option value="Ramcharitmanas Pravachan">Ramcharitmanas Pravachan</option>
                  <option value="Youth inspiration program">Youth inspiration program</option>
                  <option value="Family value workshop">Family value workshop</option>
                  <option value="Leadership through Ramayana">Leadership through Ramayana</option>
                  <option value="Spiritual retreat">Spiritual retreat</option>
                  <option value="Custom / mixed">Custom / mixed</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="ml-1 text-sm font-medium text-cream/90">Context</label>
                <Textarea name="notes" placeholder="Board, grade bands, prior events, languages…" rows={3} />
              </div>
              <Button type="submit" variant="gold" size="lg" disabled={isSubmitting || isSuccess} className="w-full py-6 text-lg">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending…
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="mr-2 h-5 w-5" /> Received — we’ll reach out shortly
                  </>
                ) : (
                  "Submit inquiry"
                )}
              </Button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
