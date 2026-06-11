"use client";

import { ReactLenis } from "lenis/react";
import { WhatsappButton } from "@/components/whatsapp-button";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      {children}
      <WhatsappButton />
    </ReactLenis>
  );
}
