import { Mail, MessageCircle } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contato" className="mx-auto max-w-6xl px-6 py-24">
      <FadeIn className="overflow-hidden rounded-3xl border border-border bg-surface px-8 py-16 text-center sm:px-16">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">
          Contato
        </span>
        <h2 className="mx-auto mt-3 max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Vamos conversar sobre o seu próximo projeto ou dashboard?
        </h2>
        <p className="mx-auto mt-4 max-w-md text-foreground/60">
          Estou disponível para oportunidades de trabalho, freelas e
          parcerias. Escolha o canal que preferir.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
          >
            <Mail className="size-4" />
            {profile.email}
          </a>
          <a
            href={profile.social.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="size-4" />
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
