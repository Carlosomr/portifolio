import { Briefcase } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn>
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Trajetória
        </span>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Experiência profissional
        </h2>
      </FadeIn>

      <div className="relative mt-14 ml-3 border-l border-border pl-8">
        {experience.map((item, index) => (
          <FadeIn
            key={item.role + item.company}
            delay={index * 0.08}
            className="relative pb-12 last:pb-0"
          >
            <span className="absolute -left-[calc(2rem+1px)] flex size-8 items-center justify-center rounded-full border border-border bg-surface text-accent">
              <Briefcase className="size-3.5" />
            </span>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold">{item.role}</h3>
                <span className="rounded-full bg-surface-muted px-3 py-1 text-xs text-foreground/60">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.company}
              </p>
              <p className="mt-3 text-sm text-foreground/60">
                {item.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
