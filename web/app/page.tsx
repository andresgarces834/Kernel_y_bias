import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  ChartLine,
  Clock,
  Cpu,
  Eye,
  Landmark,
  Layers,
  Lightbulb,
  Plug,
  QrCode,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TriangleAlert,
  Users,
  Volume2,
  Wifi,
  Zap,
} from "lucide-react";
import { PayfyDevice } from "@/components/payfy-device";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { CtaBand } from "@/components/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Problem />
      <HowItWorks />
      <Hardware />
      <Benefits />
      <Vision />
      <BrandBand />
      <CtaBand />
    </>
  );
}

/* ── Hero ──────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-3xl"
      />
      <div className="container-site relative grid items-center gap-16 pt-32 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-40 lg:pb-32">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-2.5">
              <span
                aria-hidden
                className="inline-block size-1.5 rounded-full bg-accent"
              />
              Kernel &amp; Bias presenta
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-6xl font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl">
              Payfy
            </h1>
            <p className="mt-4 font-display text-2xl font-medium tracking-tight text-balance text-ink/90 sm:text-3xl">
              Cobra con QR.{" "}
              <span className="text-accent">Sin mirar el celular.</span>
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-pretty text-muted sm:text-lg">
              Payfy anuncia por voz cada transferencia confirmada y la señala
              con luz, para que atiendas a tus clientes mientras la tecnología
              verifica tus pagos. Con el QR y el banco que ya usas.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/comprar" className="btn btn-primary">
                Comprar Payfy
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/payfy" className="btn btn-ghost">
                Saber más
              </Link>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              {[
                { icon: Landmark, text: "Sin cambiar de banco" },
                { icon: Volume2, text: "Anuncio por voz al instante" },
                { icon: Zap, text: "Instalación en minutos" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon className="size-4 text-accent" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={200} className="px-4 pt-6 pb-8 sm:px-8 lg:px-0">
          <PayfyDevice />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Franja de confianza ───────────────────────────────────────────────── */

function TrustStrip() {
  const items = [
    "Hecho en Colombia",
    "Compatible con tu banco",
    "Anuncio por voz",
    "LED de confirmación",
    "Conectividad WiFi",
    "Firmware actualizable",
  ];
  return (
    <section
      aria-label="Características destacadas"
      className="border-y border-line bg-elevated/40"
    >
      <div className="container-site flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-6 lg:justify-between">
        {items.map((item) => (
          <span
            key={item}
            className="font-mono text-[11px] tracking-[0.22em] text-faint uppercase"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ── El problema ───────────────────────────────────────────────────────── */

const problems = [
  {
    icon: Smartphone,
    title: "El celular como cuello de botella",
    text: "Después de cada pago con QR, el comerciante debe tomar su teléfono para verificar que la transferencia sí llegó.",
  },
  {
    icon: Eye,
    title: "Atención interrumpida",
    text: "Cada verificación manual desvía la atención del cliente que está al frente y del que espera en la fila.",
  },
  {
    icon: Clock,
    title: "Cobros más lentos",
    text: "Desbloquear el teléfono, abrir la app y buscar la notificación agrega segundos a cada venta. Miles de veces al mes.",
  },
  {
    icon: TriangleAlert,
    title: "Comprobantes falsificados",
    text: "Aceptar un pantallazo como prueba de pago abre la puerta a fraudes que le cuestan dinero real al negocio.",
  },
  {
    icon: Wifi,
    title: "Incertidumbre sin conexión",
    text: "Cuando la señal falla, no hay forma de saber si el pago entró. La duda detiene la operación.",
  },
  {
    icon: Users,
    title: "Solo el dueño puede verificar",
    text: "Las notificaciones llegan al teléfono personal del propietario. Los empleados no pueden confirmar ningún pago.",
  },
];

function Problem() {
  return (
    <section className="container-site py-24 sm:py-28">
      <SectionHeading
        eyebrow="El problema"
        title="Revisar el celular después de cada pago no es normal."
        description="Miles de comercios en Colombia cobran con códigos QR, pero la confirmación del pago sigue dependiendo del teléfono personal del comerciante."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 60}>
            <article className="card h-full p-7">
              <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-elevated text-muted">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ── Cómo funciona ─────────────────────────────────────────────────────── */

const steps = [
  {
    icon: QrCode,
    step: "01",
    title: "Inserta tu QR",
    text: "Coloca el código QR impreso de tu banco o billetera en el soporte acrílico de Payfy. Sin trámites, sin cambiar de cuenta.",
  },
  {
    icon: ScanLine,
    step: "02",
    title: "Tu cliente paga como siempre",
    text: "Escanea el código con la app que ya usa. El proceso de pago no cambia en nada para tus clientes.",
  },
  {
    icon: AudioLines,
    step: "03",
    title: "Payfy anuncia el pago",
    text: "Cuando la transferencia se confirma, el altavoz anuncia el valor recibido y la luz LED lo señala al instante. Nadie toca el teléfono.",
  },
];

function HowItWorks() {
  return (
    <section id="como-funciona" className="border-t border-line bg-elevated/40">
      <div className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Cómo funciona"
          title="Tres pasos. Cero fricción."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map(({ icon: Icon, step, title, text }, i) => (
            <Reveal key={step} delay={i * 90}>
              <article className="card relative h-full overflow-hidden p-8">
                <span
                  aria-hidden
                  className="absolute -top-3 right-5 font-display text-7xl font-bold text-ink/[0.05]"
                >
                  {step}
                </span>
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Anuncio de ejemplo */}
        <Reveal delay={150}>
          <figure className="card mx-auto mt-12 flex max-w-2xl flex-col items-center gap-5 p-8 text-center sm:flex-row sm:text-left">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
              <Volume2 className="size-6" aria-hidden />
            </span>
            <blockquote>
              <p className="font-display text-xl font-medium text-ink sm:text-2xl">
                «Pago recibido. Treinta y dos mil quinientos pesos.»
              </p>
              <figcaption className="mt-2 text-sm text-muted">
                Así suena Payfy cada vez que un pago se confirma en tu cuenta.
              </figcaption>
            </blockquote>
            <div
              className="ml-auto hidden h-10 items-center gap-[3px] sm:flex"
              aria-hidden
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <span
                  key={i}
                  className="wavebar w-[3px] rounded-full bg-accent"
                  style={{
                    height: [12, 22, 32, 26, 34, 18, 10][i],
                    animationDelay: `${i * 0.12}s`,
                  }}
                />
              ))}
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ── El producto (hardware) ────────────────────────────────────────────── */

const specs = [
  { icon: Cpu, label: "Microcontrolador dedicado" },
  { icon: Wifi, label: "Conectividad WiFi" },
  { icon: Volume2, label: "Altavoz integrado" },
  { icon: Lightbulb, label: "LEDs indicadores" },
  { icon: Plug, label: "Fuente de alimentación" },
  { icon: Sparkles, label: "Firmware actualizable" },
];

function Hardware() {
  return (
    <section className="container-site py-24 sm:py-28">
      <SectionHeading
        eyebrow="El producto"
        title="Diseñado como infraestructura, no como un gadget."
        description="Dos piezas que trabajan juntas: un soporte que sostiene tu QR y una base que le agrega inteligencia a tu proceso de cobro."
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="card h-full p-8">
            <p className="eyebrow">Soporte QR</p>
            <h3 className="mt-3 font-display text-2xl font-semibold">
              Tu QR, siempre visible
            </h3>
            <p className="mt-3 leading-relaxed text-muted">
              Una estructura acrílica transparente donde insertas el código QR
              impreso de tu banco o billetera digital. Puedes reemplazarlo
              cuando quieras sin modificar el dispositivo: el QR permanece
              completamente independiente de la electrónica.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              {[
                "Compatible con el QR de cualquier entidad",
                "Intercambiable en segundos",
                "Presentación profesional en tu mostrador",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <BadgeCheck
                    className="mt-0.5 size-4 shrink-0 text-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
        <Reveal delay={100}>
          <article className="card h-full p-8">
            <p className="eyebrow">Base inteligente</p>
            <h3 className="mt-3 font-display text-2xl font-semibold">
              Toda la inteligencia, abajo
            </h3>
            <p className="mt-3 leading-relaxed text-muted">
              La base contiene la electrónica completa del sistema: detecta la
              confirmación de la transferencia, anuncia el valor por el altavoz
              y lo señala con los LEDs. Se configura de forma guiada y recibe
              mejoras de firmware con el tiempo.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {specs.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-elevated px-4 py-3 text-sm text-ink/90"
                >
                  <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Beneficios (sección clara: la dualidad blanco/negro de la marca) ──── */

const merchantBenefits = [
  "Conservas tu banco y tu QR actual",
  "Confirmación inmediata de cada pago",
  "Menos riesgo de comprobantes falsos",
  "Tus empleados también pueden cobrar",
  "Mejor atención: nadie mira el teléfono",
  "Instalación sencilla, sin técnicos",
];

const customerBenefits = [
  "El proceso de pago no cambia en nada",
  "Sigue usando sus apps bancarias de siempre",
  "Escucha la confirmación al instante",
  "Cobros más rápidos, menos fila",
];

function Benefits() {
  return (
    <section className="border-t border-line bg-elevated/40">
      <div className="container-site py-24 sm:py-28">
        <SectionHeading
          eyebrow="Beneficios"
          title="Bueno para tu negocio. Invisible para tus clientes."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="card h-full p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Store className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">
                Para el comerciante
              </h3>
              <ul className="mt-5 space-y-3.5">
                {merchantBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px]">
                    <ShieldCheck
                      className="mt-0.5 size-[18px] shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="card h-full p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Smartphone className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">
                Para el cliente
              </h3>
              <ul className="mt-5 space-y-3.5">
                {customerBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px]">
                    <ShieldCheck
                      className="mt-0.5 size-[18px] shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 rounded-xl bg-elevated p-5 text-sm leading-relaxed text-muted">
                La mejor tecnología es la que no se nota: tu cliente solo
                percibe que pagar en tu negocio es más rápido y confiable.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Visión de Payfy ───────────────────────────────────────────────────── */

const roadmap = [
  { icon: Layers, label: "Integración con sistemas POS" },
  { icon: ChartLine, label: "Analítica de ventas en tiempo real" },
  { icon: Sparkles, label: "IA para asistencia operativa" },
  { icon: Landmark, label: "Open Finance multi-entidad" },
];

function Vision() {
  return (
    <section className="border-t border-line">
      <div className="container-site grid items-center gap-14 py-24 sm:py-28 lg:grid-cols-2">
        <SectionHeading
          align="left"
          eyebrow="Visión"
          title="Hoy, un dispositivo. Mañana, la infraestructura de tu comercio."
          description="Payfy nace anunciando pagos, pero su arquitectura está diseñada para crecer: reportes automáticos, sincronización con inventario y conexión con todo el ecosistema financiero digital. El punto de encuentro entre tu negocio físico y las finanzas digitales."
        />
        <Reveal delay={120}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {roadmap.map(({ icon: Icon, label }) => (
              <li key={label} className="card flex items-center gap-4 p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="text-sm font-medium text-ink/90">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Kernel & Bias ─────────────────────────────────────────────────────── */

function BrandBand() {
  return (
    <section className="border-t border-line bg-elevated/40">
      <div className="container-site py-24 sm:py-28">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="eyebrow flex items-center gap-2.5">
            <span
              aria-hidden
              className="inline-block size-1.5 rounded-full bg-accent"
            />
            Quiénes somos
          </p>
          <blockquote className="mt-6 font-display text-2xl font-medium tracking-tight text-balance sm:text-4xl">
            «Creemos que la tecnología debe{" "}
            <span className="text-accent">desaparecer</span> para el usuario
            final.»
          </blockquote>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">
            Kernel &amp; Bias combina ingeniería electrónica, software e
            inteligencia artificial para eliminar procesos manuales y dejar que
            la tecnología trabaje silenciosamente detrás de cada operación.
            Payfy es el primer paso.
          </p>
          <Link href="/nosotros" className="btn btn-ghost mt-9">
            Conoce Kernel &amp; Bias
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
