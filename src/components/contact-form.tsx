"use client";

import { useEffect, useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FORM_WEBHOOK } from "@/lib/forms";
import { siteConfig } from "@/lib/site-config";

const inquiryLabels: Record<string, string> = {
  mentorship: "Ram Katha / pravachan",
  speaking: "Program / seminar invite",
  consulting: "Retreat / community event",
};

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [inquiryType, setInquiryType] = useState<string>("mentorship");

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    if (hash === "speaking") setInquiryType("speaking");
    else if (hash === "consulting") setInquiryType("consulting");
    else if (hash === "session") setInquiryType("mentorship");
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const type = (formData.get("inquiryType") as string) || inquiryType;
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const city = formData.get("city") as string;
    const role = formData.get("role") as string;
    const audience = formData.get("audience") as string;
    const timeline = formData.get("timeline") as string;
    const details = formData.get("details") as string;

    const embed = {
      title: `📩 ${inquiryLabels[type] ?? "Inquiry"} — ${siteConfig.name}`,
      color: 16_758_579,
      fields: [
        { name: "Flow", value: inquiryLabels[type] ?? type, inline: true },
        { name: "Name", value: name, inline: true },
        { name: "Phone", value: phone, inline: true },
        { name: "Email", value: email || "—", inline: true },
        { name: "City / timezone", value: city || "—", inline: true },
        { name: "Role", value: role || "—", inline: true },
        { name: "Audience / grade / org", value: audience || "—", inline: false },
        { name: "Timeline", value: timeline || "—", inline: false },
        { name: "Details", value: details || "—", inline: false },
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
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      alert(`There was an error sending your request. Please email ${siteConfig.email}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
      <input type="hidden" name="inquiryType" value={inquiryType} />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { id: "mentorship", label: "Ram Katha" },
          { id: "speaking", label: "Program" },
          { id: "consulting", label: "Retreat" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setInquiryType(t.id)}
            className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-all ${
              inquiryType === t.id
                ? "border-gold bg-gold text-deep-navy shadow-lg"
                : "border-white/15 bg-white/5 text-cream hover:border-gold/40"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">Full name *</label>
          <Input name="name" placeholder="Your name" required />
        </div>
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">Phone *</label>
          <Input name="phone" type="tel" placeholder="+91 …" required />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">Email</label>
          <Input name="email" type="email" placeholder="you@email.com" />
        </div>
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">City</label>
          <Input name="city" placeholder="City / region" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">You are a…</label>
          <select
            name="role"
            className="flex h-12 w-full cursor-pointer rounded-md border border-gold/30 bg-deep-navy px-4 py-2 text-sm text-cream shadow-sm transition-all focus-within:border-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            <option value="Individual">Individual</option>
            <option value="Family">Family</option>
            <option value="Temple / community">Temple / community</option>
            <option value="School / college">School / college</option>
            <option value="Organization">Organization</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="ml-1 text-sm font-medium text-cream/90">
            {inquiryType === "consulting"
              ? "Organization / venue"
              : inquiryType === "speaking"
                ? "Organization & expected audience"
                : "Community / temple name"}
          </label>
          <Input
            name="audience"
            placeholder={
              inquiryType === "consulting"
                ? "Retreat centre, ashram, institution…"
                : inquiryType === "speaking"
                  ? "e.g. Youth group + families, 300 people"
                  : "e.g. Local temple, 5-day Ram Katha"
            }
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="ml-1 text-sm font-medium text-cream/90">Ideal timeline</label>
        <Input name="timeline" placeholder="This month / next term / flexible" />
      </div>

      <div className="space-y-2">
        <label className="ml-1 text-sm font-medium text-cream/90">Tell us what success looks like *</label>
        <Textarea
          name="details"
          required
          placeholder="Program type, dates, city, and what you hope the audience will gain…"
          rows={5}
        />
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={isSubmitting || isSuccess} className="mt-4 w-full py-6 text-lg transition-all">
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending…
          </>
        ) : isSuccess ? (
          <>
            <CheckCircle2 className="mr-2 h-5 w-5" /> Received — our desk will reply shortly
          </>
        ) : (
          <>
            Submit inquiry <Send className="ml-2 h-5 w-5" />
          </>
        )}
      </Button>
    </form>
  );
}
