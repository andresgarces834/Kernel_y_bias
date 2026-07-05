import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de cookies",
  description:
    "Información sobre el uso de cookies y tecnologías similares en el sitio web de Kernel & Bias.",
  alternates: { canonical: "/legal/cookies" },
};

export default function CookiesPage() {
  return (
    <article className="legal-prose">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Política de cookies
      </h1>
      <p className="mt-4 text-sm text-faint">
        Última actualización: 4 de julio de 2026
      </p>

      <h2>1. ¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos de texto que un sitio web almacena en
        tu navegador para recordar información sobre tu visita, como tus
        preferencias o tu sesión.
      </p>

      <h2>2. Cookies que utiliza este sitio</h2>
      <p>
        Actualmente, este sitio funciona con el mínimo posible de cookies:
      </p>
      <ul>
        <li>
          <strong>Cookies estrictamente necesarias:</strong> las requeridas
          para el funcionamiento técnico del sitio (por ejemplo, la entrega de
          contenido y la seguridad). No requieren consentimiento y no
          almacenan información personal identificable.
        </li>
        <li>
          <strong>Cookies de analítica:</strong> a la fecha de esta
          publicación, este sitio <strong>no utiliza</strong> herramientas de
          analítica ni de publicidad. Si esto cambia, actualizaremos esta
          política y solicitaremos tu consentimiento cuando la ley lo exija.
        </li>
      </ul>

      <h2>3. Cookies de terceros</h2>
      <p>
        Al hacer clic en enlaces hacia servicios de terceros (WhatsApp, redes
        sociales, plataformas de video), esos servicios pueden instalar sus
        propias cookies bajo sus propias políticas, que te recomendamos
        revisar.
      </p>

      <h2>4. Cómo gestionar las cookies</h2>
      <p>
        Puedes configurar tu navegador para bloquear o eliminar cookies en
        cualquier momento desde sus ajustes de privacidad. Ten en cuenta que
        bloquear las cookies estrictamente necesarias puede afectar el
        funcionamiento del sitio.
      </p>

      <h2>5. Contacto</h2>
      <p>
        Si tienes preguntas sobre esta política, escríbenos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
