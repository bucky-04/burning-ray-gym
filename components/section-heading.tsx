import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, text, align = "left" }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-orange-300">{eyebrow}</p> : null}
      <h2 className="section-title">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-zinc-300 md:text-lg">{text}</p> : null}
    </div>
  );
}
