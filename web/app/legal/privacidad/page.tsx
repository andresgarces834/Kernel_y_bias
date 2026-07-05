import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de tratamiento de datos personales de Kernel & Bias, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia.",
  alternates: { canonical: "/legal/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <article className="legal-prose">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Política de privacidad y tratamiento de datos personales
      </h1>
      <p className="mt-4 text-sm text-faint">
        Última actualización: 4 de julio de 2026
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <p>
        <strong>{site.legalName}</strong> (en adelante, «la Compañía»), con
        domicilio en Colombia y correo electrónico de contacto{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>, es la responsable
        del tratamiento de los datos personales recolectados a través de este
        sitio web y de sus canales de atención.
      </p>

      <h2>2. Marco normativo</h2>
      <p>
        Esta política se expide en cumplimiento de la Ley Estatutaria 1581 de
        2012, el Decreto 1377 de 2013 y demás normas que regulan la protección
        de datos personales en Colombia (régimen de habeas data).
      </p>

      <h2>3. Datos que recolectamos</h2>
      <p>
        Dependiendo del canal y de la relación con la Compañía, podemos
        recolectar los siguientes datos:
      </p>
      <ul>
        <li>
          <strong>Datos de identificación y contacto:</strong> nombre, correo
          electrónico, número de teléfono y ciudad, cuando nos escribes por
          WhatsApp, correo o redes sociales.
        </li>
        <li>
          <strong>Datos comerciales:</strong> nombre del negocio, tipo de
          comercio e información necesaria para gestionar reservas, compras,
          envíos, facturación y garantías de nuestros productos.
        </li>
        <li>
          <strong>Datos técnicos básicos:</strong> información generada por el
          uso del sitio web (por ejemplo, tipo de navegador o páginas
          visitadas), únicamente con fines de seguridad y mejora del servicio.
        </li>
      </ul>

      <h2>4. Finalidades del tratamiento</h2>
      <ul>
        <li>Atender solicitudes de información, reservas y compras.</li>
        <li>Gestionar envíos, instalación, soporte técnico y garantías.</li>
        <li>Emitir facturas y cumplir obligaciones contables y legales.</li>
        <li>
          Enviar comunicaciones sobre productos y novedades de la Compañía,
          solo cuando exista autorización previa del titular.
        </li>
        <li>Mejorar nuestros productos, servicios y este sitio web.</li>
      </ul>

      <h2>5. Derechos de los titulares</h2>
      <p>Como titular de datos personales, tienes derecho a:</p>
      <ul>
        <li>Conocer, actualizar y rectificar tus datos personales.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>
          Ser informado sobre el uso que se le ha dado a tus datos personales.
        </li>
        <li>
          Presentar quejas ante la Superintendencia de Industria y Comercio
          (SIC) por infracciones al régimen de protección de datos.
        </li>
        <li>
          Revocar la autorización y/o solicitar la supresión de tus datos
          cuando no exista un deber legal o contractual que lo impida.
        </li>
        <li>Acceder de forma gratuita a tus datos personales.</li>
      </ul>

      <h2>6. Cómo ejercer tus derechos</h2>
      <p>
        Puedes ejercer tus derechos enviando una solicitud al correo{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> con el asunto
        «Habeas data», indicando tu nombre completo, el derecho que deseas
        ejercer y los hechos que dan lugar a la solicitud. Responderemos dentro
        de los términos establecidos por la ley: consultas en máximo diez (10)
        días hábiles y reclamos en máximo quince (15) días hábiles.
      </p>

      <h2>7. Transferencia y encargados</h2>
      <p>
        La Compañía podrá compartir datos con terceros que actúan como
        encargados del tratamiento (por ejemplo, empresas de mensajería para
        los envíos o proveedores de infraestructura tecnológica), únicamente
        para cumplir las finalidades descritas y bajo acuerdos que garantizan
        la seguridad y confidencialidad de la información.
      </p>

      <h2>8. Seguridad de la información</h2>
      <p>
        Adoptamos medidas técnicas, humanas y administrativas razonables para
        proteger la información y evitar su adulteración, pérdida, consulta,
        uso o acceso no autorizado.
      </p>

      <h2>9. Vigencia</h2>
      <p>
        Esta política rige a partir de su publicación. Los datos serán tratados
        durante el tiempo necesario para cumplir las finalidades descritas y
        las obligaciones legales aplicables. Cualquier cambio sustancial será
        publicado en esta misma página.
      </p>
    </article>
  );
}
