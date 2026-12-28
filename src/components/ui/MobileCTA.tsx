import Link from "next/link";
import { OpenAssistantButton } from "@/components/assistant/OpenAssistantButton";
import { Chat, WhatsApp } from "@/components/ui/Icons";

/** Home page on phones: the ways to get in touch, always in the thumb zone. Takes the place of the chat launcher (globals.css). */
export function MobileCTA({ href, label, whatsappHref, whatsapp, assistant }: { href: string; label: string; whatsappHref: string; whatsapp: string; assistant: string }) {
  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-white/10 bg-ink px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <OpenAssistantButton className="btn btn-ghost !px-4">
        <Chat className="h-5 w-5" /><span className="sr-only">{assistant}</span>
      </OpenAssistantButton>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa !bg-white !text-ink flex-1 !px-3">
        <WhatsApp /> {whatsapp}
      </a>
      <Link href={href} className="btn btn-primary flex-1 !px-3">{label}</Link>
    </div>
  );
}
