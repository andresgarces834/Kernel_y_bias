import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid mask-fade-b" />
      <div className="container-site relative flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <Image
          src="/brand/Logo_KernelyBias_sin_nombre.png"
          alt=""
          width={68}
          height={56}
          className="h-12 w-auto opacity-40 dark:hidden"
        />
        <Image
          src="/brand/Logo_KernelyBias_sin_nombre_blanco.png"
          alt=""
          width={68}
          height={56}
          className="hidden h-12 w-auto opacity-40 dark:block"
        />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Esta página no existe.
        </h1>
        <p className="mt-4 max-w-md text-muted">
          El enlace puede estar roto o la página fue movida. Volvamos a un
          lugar conocido.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Ir al inicio
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link href="/contacto" className="btn btn-ghost">
            Contactar soporte
          </Link>
        </div>
      </div>
    </section>
  );
}
