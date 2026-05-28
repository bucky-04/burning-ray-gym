"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";
import { business, navItems } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <nav className="container-padded flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-orange-400 burn-glow">
            <Flame className="h-6 w-6 text-white" />
          </span>
          <span>
            <span className="block font-display text-xl uppercase leading-none">{business.shortName}</span>
            <span className="text-xs uppercase tracking-[0.24em] text-orange-200">Gym & Wellness</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/8 hover:text-white",
                pathname === item.href && "bg-white/10 text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="secondary" size="sm">
            <a href={`tel:${business.phones[0].replace(/\s/g, "")}`}>Call</a>
          </Button>
          <Button asChild size="sm">
            <Link href="/booking">Join Now</Link>
          </Button>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/8 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="container-padded pb-5 lg:hidden">
          <div className="glass grid gap-1 rounded-lg p-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-4 py-3 text-sm text-zinc-200",
                  pathname === item.href && "bg-white/10 text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
