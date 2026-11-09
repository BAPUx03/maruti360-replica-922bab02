import { MessageCircle } from "lucide-react";

const PHONE = "919909923456";
const MESSAGE = "Hi, I'd like to know more about Maruti 360 residences.";

export function WhatsAppButton() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Maruti 360 on WhatsApp"
      className="fixed bottom-5 right-5 z-[90] flex items-center gap-3 rounded-full border border-gold/40 bg-surface-2/95 p-2 shadow-[0_18px_45px_-15px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-colors hover:border-gold md:bottom-8 md:right-8"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-surface">
        <MessageCircle size={23} aria-hidden="true" />
      </span>
      <span className="pr-2 text-[11px] uppercase tracking-[0.16em] text-foreground">
        WhatsApp Us
      </span>
    </a>
  );
}
