import Link from "next/link";
import { Camera, Flame, MapPin, Phone } from "lucide-react";
import { business, navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/70">
      <div className="container-padded grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-orange-400">
              <Flame className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-2xl uppercase">{business.name}</p>
              <p className="text-sm text-zinc-400">Premium gym and wellness studio in Berhampore.</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-zinc-400">
            Built for strength, discipline and lifestyle transformation with modern equipment,
            professional coaching and a focused community.
          </p>
        </div>

        <div>
          <p className="mb-4 font-display text-xl uppercase">Explore</p>
          <div className="grid grid-cols-2 gap-3 text-sm text-zinc-400">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-orange-200">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-sm text-zinc-400">
          <p className="font-display text-xl uppercase text-white">Visit</p>
          <p className="flex gap-3">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-orange-300" />
            {business.address}
          </p>
          <p className="flex gap-3">
            <Phone className="mt-1 h-4 w-4 shrink-0 text-orange-300" />
            {business.phones.join(" / ")}
          </p>
          <a
            href={`https://www.instagram.com/${business.instagram}/`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-orange-200 hover:text-white"
          >
            <Camera className="h-4 w-4" /> @{business.instagram}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}
