import type { Metadata } from "next";
import {
  BadgeCheck,
  Mail,
  MessageCircle,
  Package,
  Plug,
  ScanLine,
  Speaker,
  Truck,
  Wrench,
} from "lucide-react";
import { PayfyDevice } from "@/components/payfy-device";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Faq } from "@/components/faq";
import { WhatsappIcon } from "@/components/icons";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Comprar Payfy — Reserva tu unidad",
  description:
    "Reserva tu Payfy: el dispositivo que anuncia por voz los pagos QR de tu comercio. Preventa abierta para los primeros negocios en Colombia.",
  alternates: { canonical: "/comprar" },
};

const included = [
  { icon: Speaker, text: "Base inteligente Payfy (altavoz, LEDs y WiFi)" },
  { icon: ScanLine, text: "Soporte acrílico para el QR de tu banco" },
  { icon: Plug, text: "Fuente de alimentación" },
  { icon: Wrench, text: "Configuración guiada desde tu celular" },
  { icon: BadgeCheck, text: "Garantía de 12 meses" },
  { icon: Truck, text: "Envío a todo Colombia" },
];

const steps = [
  {
    step: "01",
    title: "Escríbenos",
    text: "Por WhatsApp o correo. Te contamos disponibilidad, precio de lanzamiento y tiempos de entrega.",
  },
  {
    step: "02",
    title: "Reserva tu unidad",
    text: "Las primeras unidades de la preventa son limitadas y se asignan por orden de reserva.",
  },
  {
    step: "03",
    title: "Recíbelo e instálalo",
    text: "Conéctalo a la corriente, vincúlalo a tu WiFi, inserta tu QR y empieza a cobrar sin mirar el celular.",
  },
];

const faqItems = [
  {
    question: "¿Cuánto cuesta Payfy?",
    answer:
      "El precio de lanzamiento se anuncia a los comercios registrados en la preventa. Escríbenos por WhatsApp y te lo confirmamos de inmediato, sin compromiso.",
  },
  {
    question: "¿Necesito cambiar de banco para usarlo?",
    answer:
      "No. Payfy funciona con el QR impreso de la entidad que ya usas. Conservas tu cuenta, tu banco y tu operación financiera tal como está.",
  },
  {
    question: "¿Qué necesito para que funcione en mi negocio?",
    answer:
      "Solo tres cosas: una red WiFi, un tomacorriente y el código QR impreso de tu banco o billetera digital.",
  },
  {
    question: "¿Tiene garantía?",
    answer:
      "Sí, todas las unidades incluyen garantía de 12 meses por defectos de fabricación, además de soporte directo del equipo de Kernel & Bias.",
  },
  {
    question: "¿Hacen envíos fuera de las ciudades principales?",
    answer:
      "Sí, enviamos a todo Colombia a través de transportadoras aliadas. El tiempo de entrega depende de tu ubicación y te lo confirmamos al momento de la reserva.",
  },
  {
    question: "¿Puedo comprar varias unidades para mi cadena o distribuir Payfy?",
    answer:
      "Claro. Para compras por volumen o alianzas de distribución, escríbenos a ventas y te preparamos una propuesta a la medida.",
  },
];

export default function ComprarPage() {
  return (
    <>
      {/* Hero de compra */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl"
        />
        <div className="container-site relative grid items-center gap-16 pt-32 pb-20 lg:grid-cols-2 lg:pt-40 lg:pb-28">
          <div>
            <Reveal>
              <p className="chip border-accent/30 text-accent">
                <span
                  aria-hidden
                  className="led-pulse inline-block size-1.5 rounded-full bg-accent"
                />
                Preventa abierta — unidades limitadas
              </p>
              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                Reserva tu Payfy.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
                Sé de los primeros comercios en Colombia en cobrar con QR sin
                mirar el celular. Reserva sin costo: te confirmamos precio de
                lanzamiento y fecha de entrega por WhatsApp.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl(
                    "Hola, quiero reservar una unidad de Payfy en preventa.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <WhatsappIcon className="size-4" aria-hidden />
                  Reservar por WhatsApp
                </a>
                <a
                  href={`mailto:${site.salesEmail}?subject=${encodeURIComponent("Reserva Payfy — preventa")}`}
                  className="btn btn-ghost"
                >
                  <Mail className="size-4" aria-hidden />
                  {site.salesEmail}
                </a>
              </div>
              <p className="mt-6 text-xs text-faint">
                La reserva no genera ningún cobro. Te contactamos para
                confirmar los detalles antes de cualquier pago.
              </p>
            </Reveal>
          </div>
          <Reveal delay={180} className="px-4 pt-6 pb-8 sm:px-8 lg:px-0">
            <PayfyDevice compact />
          </Reveal>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="border-t border-line bg-elevated/40">
        <div className="container-site py-24 sm:py-28">
          <SectionHeading
            eyebrow="Qué incluye"
            title="Todo lo necesario para empezar a cobrar mejor."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {included.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 60}>
                <div className="card flex h-full items-center gap-4 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm font-medium text-ink/90">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pasos */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Cómo comprar"
          title="Reservar toma menos de cinco minutos."
        />
        <ol className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map(({ step, title, text }, i) => (
            <Reveal key={step} delay={i * 90}>
              <li className="card relative h-full overflow-hidden p-8">
                <span
                  aria-hidden
                  className="absolute -top-3 right-5 font-display text-7xl font-bold text-ink/[0.05]"
                >
                  {step}
                </span>
                <span className="font-mono text-xs tracking-[0.25em] text-accent">
                  PASO {step}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* Compras por volumen */}
        <Reveal delay={120}>
          <div className="card mt-12 flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Package className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold">
                  ¿Cadenas, franquicias o distribución?
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
                  Preparamos propuestas a la medida para compras por volumen y
                  alianzas comerciales en Latinoamérica.
                </p>
              </div>
            </div>
            <a
              href={`mailto:${site.salesEmail}?subject=${encodeURIComponent("Compra por volumen — Payfy")}`}
              className="btn btn-ghost shrink-0"
            >
              <MessageCircle className="size-4" aria-hidden />
              Hablar con ventas
            </a>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-line bg-elevated/40">
        <div className="container-site py-24 sm:py-28">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Antes de reservar, resolvemos tus dudas."
          />
          <div className="mt-12">
            <Faq items={faqItems} />
          </div>
          <Reveal delay={100}>
            <p className="mt-10 text-center text-sm text-muted">
              ¿Tienes otra pregunta?{" "}
              <a
                href={whatsappUrl("Hola, tengo una pregunta sobre Payfy.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline-offset-4 hover:underline"
              >
                Escríbenos por WhatsApp
              </a>{" "}
              y te respondemos el mismo día.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
