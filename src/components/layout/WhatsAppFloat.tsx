import { WhatsApp } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-[#04120a] shadow-[0_12px_40px_-10px_rgba(37,211,102,0.8)] transition-transform duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40 [animation-duration:2.8s]" />
      <WhatsApp className="relative h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink opacity-0 shadow-lg transition-opacity group-hover:opacity-100 sm:block">
        {label}
      </span>
    </a>
  );
}
