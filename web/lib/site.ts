/**
 * Configuración central del sitio.
 *
 * ⚠️ Datos por confirmar antes del lanzamiento (buscar "TODO"):
 *   - Dominio definitivo, número de WhatsApp y URLs de redes sociales.
 */
export const site = {
  name: "Kernel & Bias",
  legalName: "Kernel & Bias",
  tagline: "Tecnología que conecta",
  description:
    "Kernel & Bias construye infraestructura inteligente para comercios en Latinoamérica. Payfy, nuestro primer producto, anuncia por voz los pagos QR de tu negocio sin que tengas que revisar el celular.",
  // TODO: reemplazar por el dominio definitivo cuando esté registrado.
  url: "https://kernelybias.com",
  // TODO: reemplazar por los correos corporativos (contacto@/ventas@) cuando existan.
  email: "andres.garces1289@gmail.com",
  salesEmail: "andres.garces1289@gmail.com",
  whatsapp: "573123946181",
  location: "Colombia",
  foundedYear: 2026,
  social: {
    // TODO: confirmar los perfiles definitivos de cada red.
    instagram: "https://www.instagram.com/kernelybias",
    tiktok: "https://www.tiktok.com/@kernelybias",
    x: "https://x.com/kernelybias",
    linkedin: "https://www.linkedin.com/company/kernelybias",
    youtube: "https://www.youtube.com/@kernelybias",
    github: "https://github.com/kernelybias",
  },
} as const;

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: "/payfy", label: "Payfy" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;
