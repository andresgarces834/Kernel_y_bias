import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/icons";
import { site, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto — Hablemos de tu negocio",
  description:
    "Contáctanos por WhatsApp, correo o redes sociales. Resolvemos tus dudas sobre Payfy y las soluciones de Kernel & Bias el mismo día.",
  alternates: { canonical: "/contacto" },
};

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "TikTok", href: site.social.tiktok, Icon: TiktokIcon },
  { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "GitHub", href: site.social.github, Icon: GithubIcon },
];

export default function ContactoPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
        <div className="container-site relative pt-32 pb-16 lg:pt-40">
          <SectionHeading
            eyebrow="Contacto"
            title="Hablemos de tu negocio."
            description="¿Quieres saber más de Payfy, reservar una unidad o proponer una alianza? Escríbenos por el canal que prefieras: respondemos el mismo día hábil."
          />
        </div>
      </section>

      <section className="container-site pb-24 sm:pb-28">
        <div className="grid gap-5 lg:grid-cols-3">
          {/* WhatsApp */}
          <Reveal>
            <article className="card flex h-full flex-col p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <WhatsappIcon className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-xl font-semibold">
                WhatsApp
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                El canal más rápido. Ideal para reservas de Payfy, dudas de
                instalación y soporte.
              </p>
              <a
                href={whatsappUrl("Hola, quiero más información sobre Payfy.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-6"
              >
                <WhatsappIcon className="size-4" aria-hidden />
                Abrir chat
              </a>
            </article>
          </Reveal>

          {/* Correo */}
          <Reveal delay={80}>
            <article className="card flex h-full flex-col p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Mail className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-xl font-semibold">
                Correo electrónico
              </h2>
              <div className="mt-2 flex-1 space-y-3 text-sm leading-relaxed text-muted">
                {(site.email as string) === (site.salesEmail as string) ? (
                  <p>
                    Contacto, soporte y ventas:{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {site.email}
                    </a>
                  </p>
                ) : (
                  <>
                    <p>
                      General y soporte:{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="font-medium text-ink underline-offset-4 hover:underline"
                      >
                        {site.email}
                      </a>
                    </p>
                    <p>
                      Ventas y distribución:{" "}
                      <a
                        href={`mailto:${site.salesEmail}`}
                        className="font-medium text-ink underline-offset-4 hover:underline"
                      >
                        {site.salesEmail}
                      </a>
                    </p>
                  </>
                )}
              </div>
              <a href={`mailto:${site.email}`} className="btn btn-ghost mt-6">
                Escribir correo
              </a>
            </article>
          </Reveal>

          {/* Redes */}
          <Reveal delay={160}>
            <article className="card flex h-full flex-col p-8">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MapPin className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-xl font-semibold">
                Redes sociales
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                Síguenos para conocer novedades del producto, demostraciones y
                el detrás de cámaras de la ingeniería.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="size-[17px]" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        {/* Datos operativos */}
        <Reveal delay={120}>
          <div className="card mt-5 grid gap-8 p-8 sm:grid-cols-2">
            <div className="flex items-start gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <h3 className="font-semibold text-ink">Horario de atención</h3>
                <p className="mt-1 text-sm text-muted">
                  Lunes a viernes, 8:00 a. m. – 6:00 p. m. (hora de Colombia).
                  Los mensajes fuera de horario se responden el siguiente día
                  hábil.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <h3 className="font-semibold text-ink">Ubicación</h3>
                <p className="mt-1 text-sm text-muted">
                  {site.location}. Enviamos Payfy a todo el país y atendemos
                  alianzas en toda Latinoamérica.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 text-center text-xs leading-relaxed text-faint">
            Para solicitudes relacionadas con protección de datos personales
            (Ley 1581 de 2012), escríbenos a{" "}
            <a
              href={`mailto:${site.email}`}
              className="underline underline-offset-4"
            >
              {site.email}
            </a>{" "}
            indicando «Habeas data» en el asunto.
          </p>
        </Reveal>
      </section>
    </>
  );
}
