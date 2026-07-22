import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/fade-in";
import { skillGroups } from "@/lib/data";

export function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn>
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Sobre mim
        </span>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          Convertendo dados em Resultados 
        </h2>
        <p className="mt-5 max-w-2xl text-foreground/60">
          Atuo como Analista de Dados na área de Inovação do Hospital
          Edmundo Vasconcelos (Grupo Bradesco), desenvolvendo dashboards e
          indicadores estratégicos com Power BI, Python, SQL e Oracle. Sou 
          formado em Análise e Desenvolvimento de Sistemas e estou cursando Pós Graduação em
          Inteligencia Artificial e Ciencias de Dados. Com essa bagagem ela me permite construir
          soluções que vão da análise de dados à entrega de produto (Dashboard e Software)
        </p>
      </FadeIn>

      <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <StaggerItem
            key={group.title}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h3 className="text-sm font-semibold text-accent">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-surface-muted px-3 py-1 text-xs text-foreground/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
