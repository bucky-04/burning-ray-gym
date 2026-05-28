import { MessageCircle } from "lucide-react";
import { business } from "@/lib/site-data";

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${business.whatsapp}?text=Hi%20Burning%20Ray%2C%20I%20want%20to%20know%20about%20membership.`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-md bg-[#25D366] text-white shadow-[0_0_35px_rgba(37,211,102,0.45)] transition hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
