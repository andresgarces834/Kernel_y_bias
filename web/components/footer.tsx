import Link from "next/link";
import Image from "next/image";
import { site, whatsappUrl } from "@/lib/site";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/icons";

const columns = [
  {
    title: "Producto",
    links: [
      { label: "Payfy", href: "/payfy" },
      { label: "Cómo funciona", href: "/payfy#como-funciona" },
      { label: "Comprar", href: "/comprar" },
      { label: "Preguntas frecuentes", href: "/comprar#faq" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Nosotros", href: "/nosotros" },
      { label: "Contacto", href: "/contacto" },
      { label: "Escríbenos por WhatsApp", href: whatsappUrl("Hola, quiero más información sobre Payfy.") },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", href: "/legal/privacidad" },
      { label: "Términos y condiciones", href: "/legal/terminos" },
      { label: "Política de cookies", href: "/legal/cookies" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "TikTok", href: site.social.tiktok, Icon: TiktokIcon },
  { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "GitHub", href: site.social.github, Icon: GithubIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-site py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Marca */}
          <div>
            <Link href="/" aria-label="Kernel & Bias — inicio">
              <Image
                src="/brand/Logo_KernelyBias_largo.png"
                alt="Kernel & Bias — Tecnología que conecta"
                width={230}
                height={45}
                className="h-10 w-auto dark:hidden"
              />
              <Image
                src="/brand/Logo_KernelyBias_largo_Blanco.png"
                alt="Kernel & Bias — Tecnología que conecta"
                width={230}
                height={45}
                className="hidden h-10 w-auto dark:block"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Infraestructura inteligente para que el comercio latinoamericano
              opere más rápido, más seguro y sin fricción. La tecnología
              trabaja; tú atiendes tu negocio.
            </p>
            <ul className="mt-6 flex items-center gap-2" aria-label="Redes sociales">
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
          </div>

          {/* Enlaces */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.25em] text-faint uppercase">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => {
                    const external = link.href.startsWith("http");
                    return (
                      <li key={link.label}>
                        {external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-sm text-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Contacto directo */}
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
            <a
              href={`mailto:${site.email}`}
              className="transition-colors hover:text-ink"
            >
              {site.email}
            </a>
            <a
              href={whatsappUrl("Hola, quiero más información sobre Payfy.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <WhatsappIcon className="size-4" aria-hidden />
              WhatsApp
            </a>
            <span>{site.location}</span>
          </div>
          <p className="font-mono text-xs tracking-wide text-faint">
            {site.tagline}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos los derechos
            reservados.
          </p>
          <p>Diseñado y desarrollado en Colombia.</p>
        </div>
      </div>
    </footer>
  );
}
