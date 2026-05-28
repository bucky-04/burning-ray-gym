import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-padded flex min-h-[70vh] flex-col items-start justify-center gap-6">
      <p className="text-sm uppercase tracking-[0.35em] text-orange-300">404</p>
      <h1 className="font-display text-6xl uppercase">Page not found</h1>
      <p className="max-w-xl text-zinc-300">This route has stepped off the training floor.</p>
      <Button asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}
