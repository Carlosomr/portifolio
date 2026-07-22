import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-6xl px-6 py-8">
      <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-foreground/50 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Todos os direitos
          reservados.
        </p>
        <p>Desenvolvido com Next.js, Tailwind CSS e Framer Motion.</p>
      </div>
    </footer>
  );
}
