"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarCheck, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { stats } from "@/lib/site-data";
import { useCountUp } from "@/hooks/use-count-up";

function Stat({ value, label }: { value: string; label: string }) {
  const count = useCountUp(value);
  return (
    <div className="min-w-0 border-l border-white/15 pl-4">
      <p className="font-display text-3xl uppercase text-white md:text-4xl">{count}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-400">{label}</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <Image
        src="/images/hero-gym.png"
        alt="Cinematic premium gym floor with strength equipment"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.94),rgba(0,0,0,0.58)_45%,rgba(0,0,0,0.18)),linear-gradient(180deg,rgba(0,0,0,0.25),#050505_95%)]" />
      <div className="absolute right-0 top-24 z-[1] hidden h-[62vh] w-[46vw] overflow-hidden opacity-35 md:block">
        <Image
          src="/gallery/logo.jpg"
          alt=""
          fill
          sizes="46vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,92,31,0.08),rgba(0,0,0,0.78)_68%),linear-gradient(90deg,rgba(0,0,0,0.9),rgba(0,0,0,0.18))]" />
      </div>

      <div className="container-padded relative z-10 flex min-h-[calc(100vh-80px)] items-center py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.72fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-orange-300/25 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-orange-200">
              <Flame className="h-4 w-4" /> Berhampore performance studio
            </div>
            <h1 className="font-display text-[clamp(3.1rem,7.4vw,6.4rem)] uppercase leading-[0.92] tracking-normal">
              Transform Your Body. <span className="text-gradient">Elevate Your Lifestyle.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-200 md:text-xl">
              Build strength, wellness and discipline inside a focused premium gym atmosphere
              designed for transformation, coaching and consistency.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/booking">
                  Join Now <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/booking">
                  <CalendarCheck className="h-5 w-5" /> Book Free Consultation
                </Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative grid gap-4"
          >
            <div className="glass burn-glow rounded-lg p-5">
              <p className="text-xs uppercase tracking-[0.32em] text-orange-200">Transformation highlight</p>
              <p className="mt-3 font-display text-4xl uppercase">Stronger. Leaner. More disciplined.</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">
                Coaching-led routines for weight loss, muscle gain and confidence that lasts beyond the workout.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 rounded-lg border border-white/10 bg-black/35 p-5 backdrop-blur">
              {stats.map((stat) => (
                <Stat key={stat.label} {...stat} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#features"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.28em] text-zinc-400 md:flex"
      >
        Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
