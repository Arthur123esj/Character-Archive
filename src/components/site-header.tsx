"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "/", label: "Início" },
  { href: "/personagens", label: "Personagens" },
  { href: "/universos", label: "Universos" },
  { href: "/historias", label: "Histórias" },
  { href: "/estudio", label: "Estúdio" },
  { href: "/sobre", label: "Sobre" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Character Archive - início" onClick={() => setMenuOpen(false)}>
          <Image src="/character-archive-mark.svg" alt="" width={42} height={42} priority />
          <span className="brand-copy">
            <strong>CHARACTER</strong>
            <span>ARCHIVE</span>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "nav-link active" : "nav-link"}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <span className="language-chip">PT-BR <span aria-hidden="true">⌄</span></span>
          <Link className="button button-small button-outline" href="/entrar">Entrar</Link>
          <Link className="button button-small button-primary" href="/cadastro">Criar conta</Link>
        </div>
      </div>
    </header>
  );
}
