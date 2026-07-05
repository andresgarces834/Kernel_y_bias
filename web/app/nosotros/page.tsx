import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Globe,
  Puzzle,
  Repeat,
  Rocket,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Nosotros — Ingeniería que trabaja en silencio",
  description:
    "Kernel & Bias construye infraestructura tecnológica para el comercio, las finanzas y la automatización empresarial en Latinoamérica. Conoce nuestra misión, visión y filosofía.",
  alternates: { canonical: "/nosotros" },
};

const principles = [
  {
    number: "01",
    icon: Cpu,
    title: "Ingeniería antes que complejidad",
    text: "Preferimos soluciones simples, robustas y confiables antes que productos llenos de funciones innecesarias.",
  },
  {
    number: "02",
    icon: Repeat,
    title: "Automatización antes que intervención humana",
    text: "Cada tarea repetitiva representa una oportunidad para ser automatizada.",
  },
  {
    number: "03",
    icon: Puzzle,
    title: "Compatibilidad antes que dependencia",
    text: "Nuestros productos se integran con los ecosistemas existentes, sin obligar al usuario a cambiar su forma de trabajar.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Escalabilidad desde el primer día",
    text: "Cada producto se diseña para resolver un problema actual y convertirse en la base de nuevas soluciones futuras.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl"
        />
        <div className="container-site relative pt-32 pb-20 lg:pt-40 lg:pb-24">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="eyebrow flex items-center gap-2.5">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-accent"
              />
              Kernel &amp; Bias
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Ingeniería que trabaja{" "}
              <span className="text-accent">en silencio</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
              No desarrollamos dispositivos complejos ni software difícil de
              usar. Construimos infraestructura inteligente que permite a las
              personas y a las empresas hacer sus actividades diarias de forma
              más rápida, segura y automatizada.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="border-t border-line bg-elevated/40">
        <div className="container-site grid gap-5 py-24 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <article className="card h-full p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Rocket className="size-6" aria-hidden />
              </span>
              <p className="eyebrow mt-6">Nuestra misión</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Eliminar procesos manuales. Reducir errores humanos.
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Resolvemos problemas reales combinando ingeniería electrónica,
                desarrollo de software, inteligencia artificial, automatización
                e integración con servicios digitales. Nuestro propósito es que
                la tecnología trabaje silenciosamente detrás de cada operación.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Cada producto de Kernel &amp; Bias nace de la misma filosofía:
                identificar una necesidad cotidiana que miles de personas
                consideran «normal» y convertirla, mediante ingeniería, en una
                experiencia mucho más eficiente.
              </p>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="card h-full p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Globe className="size-6" aria-hidden />
              </span>
              <p className="eyebrow mt-6">Nuestra visión</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Tecnología propia, diseñada para Latinoamérica.
              </h2>
              <p className="mt-4 leading-relaxed text-muted">
                Aspiramos a ser una empresa latinoamericana reconocida por
                desarrollar infraestructura tecnológica para el comercio, las
                finanzas y la automatización empresarial: un ecosistema donde
                hardware y software trabajan juntos para conectar personas,
                negocios y servicios financieros.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Creemos que Latinoamérica necesita empresas capaces de crear
                tecnología propia, diseñada para las necesidades de nuestra
                región, sin depender exclusivamente de soluciones importadas.
                Kernel &amp; Bias busca convertirse en esa empresa.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Filosofía */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Nuestra filosofía"
          title="Cuatro principios. Cero adornos."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {principles.map(({ number, icon: Icon, title, text }, i) => (
            <Reveal key={number} delay={i * 70}>
              <article className="card relative h-full overflow-hidden p-8">
                <span
                  aria-hidden
                  className="absolute -top-4 right-4 font-display text-8xl font-bold text-ink/[0.05]"
                >
                  {number}
                </span>
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-balance">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* El nombre */}
      <section className="border-t border-line bg-elevated/40">
        <div className="container-site grid items-center gap-14 py-24 sm:py-28 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="El nombre"
            title="¿Por qué Kernel & Bias?"
            description="Nuestro nombre une los dos mundos en los que trabajamos: los sistemas que hacen funcionar las máquinas y la inteligencia que las hace aprender."
          />
          <Reveal delay={120}>
            <div className="grid gap-4">
              <div className="card flex items-start gap-4 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Cpu className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Kernel</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    El núcleo de todo sistema operativo: la capa donde el
                    software toca el hardware. Representa nuestra base de
                    ingeniería electrónica y sistemas embebidos.
                  </p>
                </div>
              </div>
              <div className="card flex items-start gap-4 p-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Sparkles className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">Bias</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    El parámetro que ajusta el aprendizaje de una red neuronal.
                    Representa la inteligencia artificial y la automatización
                    que hacen que nuestros productos piensen por ti.
                  </p>
                </div>
              </div>
              <Link href="/payfy" className="btn btn-ghost mt-2 self-start">
                Conoce Payfy, nuestro primer producto
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="La tecnología trabaja. Tú atiendes tu negocio."
        description="Payfy es la primera pieza de nuestro ecosistema de infraestructura para comercios. Empieza hoy."
      />
    </>
  );
}
