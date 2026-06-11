"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { seminarFaqs, type SeminarFaqItem } from "@/data/seminar-faqs";

function FaqAnswer({ faq }: { faq: SeminarFaqItem }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-deep-navy/75">
      {faq.paragraphs?.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
      {faq.listIntro ? <p>{faq.listIntro}</p> : null}
      {faq.listItems ? (
        <ul className="space-y-2 pl-1">
          {faq.listItems.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {faq.listOutro ? <p>{faq.listOutro}</p> : null}
    </div>
  );
}

export function SeminarFaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(seminarFaqs[0]?.id ?? null);

  function toggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border-2 border-black/10 bg-white shadow-xl">
      {seminarFaqs.map((faq, index) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={cn(
              "border-black/10",
              index !== seminarFaqs.length - 1 && "border-b",
            )}
          >
            <button
              type="button"
              id={`faq-trigger-${faq.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              onClick={() => toggle(faq.id)}
              className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition hover:bg-cream/60 md:px-8 md:py-6"
            >
              <span className="font-serif text-lg font-bold leading-snug text-deep-navy md:text-xl">
                {faq.question}
              </span>
              <span
                className={cn(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 bg-cream transition duration-300",
                  isOpen && "border-gold/40 bg-gold/10",
                )}
              >
                <ChevronDown
                  className={cn("h-5 w-5 text-deep-navy/70 transition-transform duration-300", isOpen && "rotate-180 text-gold")}
                />
              </span>
            </button>
            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${faq.id}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="border-t border-black/5 bg-cream/40 px-6 pb-6 pt-4 md:px-8 md:pb-8 md:pt-5">
                  <FaqAnswer faq={faq} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
