"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Principal"
        className="container-site flex h-16 items-center justify-between"
      >
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label="Kernel & Bias — inicio"
        >
          <Image
            src="/brand/Logo_KernelyBias_sin_nombre.png"
            alt=""
            width={34}
            height={28}
            priority
            className="h-6 w-auto dark:hidden"
          />
          <Image
            src="/brand/Logo_KernelyBias_sin_nombre_blanco.png"
            alt=""
            width={34}
            height={28}
            priority
            className="hidden h-6 w-auto dark:block"
          />
          <span className="font-display text-sm font-semibold tracking-[0.22em] text-ink">
            KERNEL&nbsp;&amp;&nbsp;BIAS
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors ${
                pathname === item.href
                  ? "text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/comprar" className="btn btn-primary h-10 px-6">
            Comprar Payfy
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex size-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div
          id="menu-movil"
          className="border-t border-line bg-canvas/95 backdrop-blur-xl md:hidden"
        >
          <div className="container-site flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-base text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/comprar"
              onClick={closeMenu}
              className="btn btn-primary mt-3"
            >
              Comprar Payfy
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
