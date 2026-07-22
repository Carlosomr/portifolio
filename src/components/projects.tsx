"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Construction } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ProjectCard } from "@/components/project-card";
import { projects, projectCategories, type ProjectCategory } from "@/lib/data";

const filters: Array<ProjectCategory | "Todos"> = ["Todos", ...projectCategories];

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("Todos");

  const filtered =
    active === "Todos" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn>
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Trabalhos
        </span>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Projetos e Dashboards
        </h2>
        <p className="mt-5 max-w-2xl text-foreground/60">
          Uma seleção de dashboards de BI, sistemas web e sites que
          desenvolvi.
        </p>
      </FadeIn>

      {projects.length === 0 ? (
        <FadeIn
          delay={0.1}
          className="mt-10 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-20 text-center"
        >
          <Construction className="size-8 text-foreground/30" />
          <p className="font-medium text-foreground/70">
            Projetos em breve
          </p>
          <p className="max-w-sm text-sm text-foreground/50">
            Estou organizando dashboards e sistemas para exibir aqui. Volte
            em breve ou entre em contato para ver exemplos do meu trabalho.
          </p>
        </FadeIn>
      ) : (
        <>
          <FadeIn delay={0.1} className="mt-8 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active === filter
                    ? "border-accent bg-accent text-white"
                    : "border-border text-foreground/60 hover:border-accent hover:text-accent"
                }`}
              >
                {filter}
              </button>
            ))}
          </FadeIn>

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </section>
  );
}
