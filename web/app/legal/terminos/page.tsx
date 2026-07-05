import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Términos y condiciones de uso del sitio web de Kernel & Bias y de la compra de productos Payfy.",
  alternates: { canonical: "/legal/terminos" },
};

export default function TerminosPage() {
  return (
    <article className="legal-prose">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Términos y condiciones
      </h1>
      <p className="mt-4 text-sm text-faint">
        Última actualización: 4 de julio de 2026
      </p>

      <h2>1. Aceptación</h2>
      <p>
        Al acceder y utilizar este sitio web, operado por{" "}
        <strong>{site.legalName}</strong> («la Compañía»), aceptas estos
        términos y condiciones. Si no estás de acuerdo con ellos, te pedimos no
        utilizar el sitio.
      </p>

      <h2>2. Objeto del sitio</h2>
      <p>
        Este sitio tiene fines informativos y comerciales: presenta a la
        Compañía y sus productos —incluido Payfy— y permite iniciar procesos de
        reserva o compra a través de nuestros canales de atención (WhatsApp y
        correo electrónico).
      </p>

      <h2>3. Propiedad intelectual</h2>
      <p>
        Las marcas «Kernel &amp; Bias» y «Payfy», los logotipos, los textos,
        las imágenes, el diseño del sitio y el diseño de los productos son
        propiedad de la Compañía o se usan bajo autorización. Queda prohibida
        su reproducción, distribución o uso comercial sin autorización previa y
        escrita.
      </p>

      <h2>4. Proceso de compra y reserva</h2>
      <ul>
        <li>
          Las reservas realizadas a través de los canales de la Compañía no
          generan cobro automático: todo pago se confirma de manera expresa con
          el cliente antes de efectuarse.
        </li>
        <li>
          Los precios, promociones y tiempos de entrega se informan al momento
          de la reserva y pueden variar según disponibilidad.
        </li>
        <li>
          Las ventas se rigen por el Estatuto del Consumidor colombiano (Ley
          1480 de 2011), incluyendo el derecho de retracto y las garantías
          legales aplicables.
        </li>
      </ul>

      <h2>5. Garantía</h2>
      <p>
        Los productos Payfy cuentan con garantía por defectos de fabricación
        conforme a la ley y a las condiciones informadas al momento de la
        compra. La garantía no cubre daños por mal uso, manipulación de la
        electrónica, humedad o intervenciones de terceros no autorizados.
      </p>

      <h2>6. Funcionamiento del producto</h2>
      <p>
        Payfy requiere conexión a internet (WiFi) y depende de la
        disponibilidad de los servicios de las entidades financieras con las
        que opera el comercio. La Compañía trabaja para ofrecer la mayor
        confiabilidad posible, pero no es responsable por interrupciones
        atribuibles a terceros, como fallas del proveedor de internet o de la
        entidad financiera.
      </p>

      <h2>7. Limitación de responsabilidad</h2>
      <p>
        La información de este sitio se ofrece de buena fe y puede ser
        actualizada en cualquier momento. La Compañía no será responsable por
        decisiones tomadas exclusivamente con base en el contenido del sitio ni
        por daños derivados del uso indebido de este.
      </p>

      <h2>8. Enlaces a terceros</h2>
      <p>
        El sitio puede contener enlaces a plataformas de terceros (por ejemplo,
        WhatsApp o redes sociales). La Compañía no controla ni se hace
        responsable del contenido o las políticas de privacidad de esos sitios.
      </p>

      <h2>9. Ley aplicable y jurisdicción</h2>
      <p>
        Estos términos se rigen por las leyes de la República de Colombia.
        Cualquier controversia será resuelta ante los jueces competentes de
        Colombia, sin perjuicio de los mecanismos de protección al consumidor
        disponibles ante la Superintendencia de Industria y Comercio (SIC).
      </p>

      <h2>10. Contacto</h2>
      <p>
        Para cualquier inquietud sobre estos términos, escríbenos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
