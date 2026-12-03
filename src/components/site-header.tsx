"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "/", label: "Início", symbol: "⌂" },
  { href: "/personagens", label: "Personagens", symbol: "♙" },
  { href: "/universos", label: "Universos", symbol: "◉" },
  { href: "/historias", label: "Histórias", symbol: "▤" },
  { href: "/estudio", label: "Estúdio", symbol: "✒" },
  { href: "/biblioteca", label: "Biblioteca", symbol: "▱" },
];

type SiteHeaderProps = {
  isAuthenticated: boolean;
  isAdmin: boolean;
};

export function SiteHeader({ isAuthenticated, isAdmin }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const accountHref = isAuthenticated ? "/painel" : "/entrar";
  const accountLabel = isAuthenticated ? "Meu arquivo" : "Entrar";

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Character Archive - início" onClick={() => setMenuOpen(false)}>
          <Image src="/character-archive-mark.svg" alt="" width={48} height={48} priority />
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
          <span /><span /><span />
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
                <span className="nav-symbol" aria-hidden="true">{link.symbol}</span>{link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link className="header-search" href="/biblioteca" aria-label="Buscar na biblioteca">⌕</Link>
          {isAdmin && (
            <Link className="button button-small button-outline admin-header-button" href="/admin">Administração</Link>
          )}
          <Link className="button button-small button-outline" href={accountHref}>
            <span className="login-symbol" aria-hidden="true">♙</span> {accountLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
