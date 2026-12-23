"use client";

import { MessageSquareText } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SS Auto Industries on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 shadow-xl border border-emerald-400/30 transition-all hover:scale-105"
    >
      <MessageSquareText className="h-5 w-5" />
      <span className="hidden sm:inline text-sm font-semibold tracking-wide">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
