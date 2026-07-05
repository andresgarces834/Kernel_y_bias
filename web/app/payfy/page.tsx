import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  ChartLine,
  Cpu,
  FileText,
  Landmark,
  Layers,
  Lightbulb,
  Package,
  Plug,
  QrCode,
  ScanLine,
  Sparkles,
  Volume2,
  Wifi,
} from "lucide-react";
import { PayfyDevice } from "@/components/payfy-device";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Payfy — El anunciador de pagos QR para tu comercio",
  description:
    "Payfy anuncia por voz cada pago QR confirmado en tu negocio, con el banco que ya usas. Soporte acrílico para tu QR + base inteligente con altavoz, LEDs y WiFi.",
  alternates: { canonical: "/payfy" },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Payfy",
  brand: { "@type": "Brand", name: site.name },
  description:
    "Plataforma física y digital que anuncia por voz los pagos QR confirmados en comercios. Compatible con el QR de cualquier entidad financiera.",
  url: `${site.url}/payfy`,
  category: "Point of Sale Equipment",
};

const architecture = [
  {
    icon: QrCode,
    title: "Soporte QR",
    text: "Estructura acrílica transparente donde insertas el QR impreso de tu banco o billetera. Se reemplaza en segundos y es totalmente independiente de la electrónica.",
  },
  {
    icon: Cpu,
    title: "Base inteligente",
    text: "Contiene el microcontrolador, la conectividad WiFi, el altavoz, los LEDs, la fuente de alimentación y el firmware. Toda la inteligencia del producto vive aquí.",
  },
];

const specs = [
  { icon: Cpu, name: "Microcontrolador", value: "Procesamiento dedicado en el dispositivo" },
  { icon: Wifi, name: "Conectividad", value: "WiFi 2.4 GHz con reconexión automática" },
  { icon: Volume2, name: "Audio", value: "Altavoz integrado con anuncio de voz en español" },
  { icon: Lightbulb, name: "Indicadores", value: "LEDs de estado y confirmación de pago" },
  { icon: Plug, name: "Alimentación", value: "Fuente de alimentación incluida" },
  { icon: Sparkles, name: "Firmware", value: "Actualizable, con mejoras continuas" },
  { icon: ScanLine, name: "Soporte QR", value: "Acrílico transparente, QR intercambiable" },
  { icon: FileText, name: "Configuración", value: "Sistema de configuración guiada desde tu celular" },
];

const roadmap = [
  {
    icon: Layers,
    title: "Integración con POS",
    text: "Conexión con los sistemas de punto de venta que ya usan los comercios.",
  },
  {
    icon: FileText,
    title: "Reportes automáticos",
    text: "Generación de reportes de ventas sin planillas ni trabajo manual.",
  },
  {
    icon: ChartLine,
    title: "Analítica en tiempo real",
    text: "Ventas, horas pico y comportamiento del negocio, en vivo.",
  },
  {
    icon: Package,
    title: "Sincronización con inventario",
    text: "El cobro conectado con el software de inventario del comercio.",
  },
  {
    icon: Sparkles,
    title: "IA operativa",
    text: "Asistencia inteligente para las decisiones diarias del negocio.",
  },
  {
    icon: Landmark,
    title: "Open Finance",
    text: "Integración con múltiples entidades financieras mediante estándares abiertos.",
  },
];

const faqItems = [
  {
    question: "¿Necesito cambiar de banco o abrir una cuenta nueva?",
    answer:
      "No. Payfy no reemplaza tu banco ni es una pasarela de pagos: agrega inteligencia a tu proceso de cobro actual. Insertas el QR impreso de la entidad que ya usas y sigues operando igual que siempre.",
  },
  {
    question: "¿Cómo sabe Payfy que un pago fue confirmado?",
    answer:
      "La base inteligente detecta la confirmación de la transferencia en tu cuenta y, en ese momento, anuncia el valor recibido por el altavoz y lo señala con su luz LED. La verificación deja de depender del teléfono personal.",
  },
  {
    question: "¿Qué se necesita para instalarlo?",
    answer:
      "Una red WiFi, un tomacorriente y el QR impreso de tu banco o billetera. La configuración es guiada y se hace desde tu celular en pocos minutos, sin técnicos.",
  },
  {
    question: "¿Mis empleados pueden verificar los pagos?",
    answer:
      "Sí. Esa es una de las razones de ser de Payfy: el anuncio por voz y la confirmación visual son públicos en el punto de venta, así cualquier persona del equipo puede cobrar con seguridad sin acceso al teléfono del propietario.",
  },
  {
    question: "¿Qué pasa si se corta el internet?",
    answer:
      "Payfy indica su estado de conexión mediante los LEDs, de modo que siempre sabes si el dispositivo está en línea. Al recuperarse la conexión, se reconecta automáticamente.",
  },
  {
    question: "¿El cliente tiene que hacer algo diferente al pagar?",
    answer:
      "Nada. Tu cliente escanea el mismo QR con la app bancaria que ya usa. La única diferencia es que ahora ambos escuchan la confirmación al instante.",
  },
];

export default function PayfyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl"
        />
        <div className="container-site relative grid items-center gap-16 pt-32 pb-20 lg:grid-cols-2 lg:pt-40 lg:pb-28">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-2.5">
                <span
                  aria-hidden
                  className="inline-block size-1.5 rounded-full bg-accent"
                />
                El producto
              </p>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                El anunciador de pagos QR para tu comercio.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
                Payfy es una plataforma física y digital que mejora la
                experiencia de los pagos con códigos QR. No reemplaza tu banco:
                agrega inteligencia al proceso de cobro que ya tienes.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/comprar" className="btn btn-primary">
                  Comprar Payfy
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <a href="#como-funciona" className="btn btn-ghost">
                  Cómo funciona
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={180} className="px-4 pt-6 pb-8 sm:px-8 lg:px-0">
            <PayfyDevice />
          </Reveal>
        </div>
      </section>

      {/* Narrativa problema → solución */}
      <section
        id="como-funciona"
        className="border-t border-line bg-elevated/40"
      >
        <div className="container-site grid gap-14 py-24 sm:py-28 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="El problema"
            title="El QR simplificó las transferencias. La confirmación sigue siendo manual."
            description="Después de que el cliente paga, el comerciante debe revisar su teléfono para verificar que la transferencia llegó: interrumpe la atención, hace el cobro más lento, facilita comprobantes falsos y deja por fuera a los empleados."
          />
          <Reveal delay={120}>
            <div className="card flex h-full flex-col justify-center gap-6 p-8">
              <p className="eyebrow">La solución</p>
              <p className="font-display text-2xl font-medium tracking-tight text-balance">
                El comerciante coloca su QR en Payfy y sigue atendiendo.
                Cuando el pago se confirma, el dispositivo lo anuncia.
              </p>
              <figure className="flex items-center gap-4 rounded-xl border border-accent/20 bg-elevated p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <AudioLines className="size-5" aria-hidden />
                </span>
                <blockquote className="text-sm text-ink/90 sm:text-base">
                  «Pago recibido. Treinta y dos mil quinientos pesos.»
                </blockquote>
              </figure>
              <ul className="grid gap-3 text-sm text-muted sm:grid-cols-2">
                {[
                  "Confirmación inmediata por voz",
                  "Señal visual con luz LED",
                  "Sin manipular el celular",
                  "Menos riesgo de fraude",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <BadgeCheck
                      className="size-4 shrink-0 text-accent"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Arquitectura */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Diseño del producto"
          title="Dos piezas. Una arquitectura pensada para durar."
          description="El QR permanece independiente de la electrónica: cambias de código cuando quieras, y el dispositivo evoluciona con actualizaciones de firmware."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {architecture.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <article className="card h-full p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Especificaciones */}
        <Reveal delay={120}>
          <div className="card mt-5 overflow-hidden">
            <h3 className="border-b border-line px-8 py-5 font-mono text-[11px] tracking-[0.25em] text-faint uppercase">
              Especificaciones
            </h3>
            <dl className="grid sm:grid-cols-2">
              {specs.map(({ icon: Icon, name, value }, i) => (
                <div
                  key={name}
                  className={`flex items-start gap-4 px-8 py-5 ${
                    i % 2 === 0 ? "sm:border-r sm:border-line" : ""
                  } ${i < specs.length - 2 ? "border-b border-line" : i === specs.length - 2 ? "border-b border-line sm:border-b-0" : ""}`}
                >
                  <Icon
                    className="mt-0.5 size-[18px] shrink-0 text-accent"
                    aria-hidden
                  />
                  <div>
                    <dt className="text-sm font-semibold text-ink">{name}</dt>
                    <dd className="mt-1 text-sm text-muted">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Visión / roadmap */}
      <section className="border-t border-line bg-elevated/40">
        <div className="container-site py-24 sm:py-28">
          <SectionHeading
            eyebrow="Visión de Payfy"
            title="De anunciador de pagos a plataforma de infraestructura."
            description="En el futuro, Payfy será el punto de conexión entre el comercio físico y el ecosistema financiero digital de millones de negocios en Latinoamérica. La misma arquitectura evolucionará para incorporar:"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roadmap.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 60}>
                <article className="card h-full p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Lo que todos preguntan antes de decidirse."
        />
        <div className="mt-12">
          <Faq items={faqItems} />
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </>
  );
}
