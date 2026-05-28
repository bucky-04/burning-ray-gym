import { features } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { MotionDiv } from "@/components/motion";

export function FeaturesSection() {
  return (
    <section id="features" className="section-y bg-[#090909]">
      <div className="container-padded">
        <SectionHeading
          eyebrow="Training ecosystem"
          title="Everything you need to train with intent"
          text="From heavy strength work to weight loss and lifestyle coaching, the floor is designed to support every stage of your fitness arc."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <MotionDiv
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="glass group rounded-lg p-6 transition hover:-translate-y-1 hover:border-orange-300/35"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-orange-500/12 text-orange-200 group-hover:bg-orange-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl uppercase">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{feature.text}</p>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
}
