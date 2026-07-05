import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WhatsappIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

export function CtaBand({
  title = "Deja que tus pagos se anuncien solos.",
  description = "Únete a los primeros comercios que cobran con QR sin mirar el celular. Instalación en minutos, con el banco que ya usas.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid mask-fade-b opacity-70"
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.09] blur-3xl"
      />
      <div className="container-site relative py-24 sm:py-28">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/comprar" className="btn btn-primary">
              Comprar Payfy
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={whatsappUrl("Hola, quiero más información sobre Payfy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <WhatsappIcon className="size-4" aria-hidden />
              Hablar con nosotros
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
