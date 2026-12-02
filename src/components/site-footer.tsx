import Link from "next/link";
import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Link className="brand footer-brand" href="/">
            <Image src="/character-archive-mark.svg" alt="" width={38} height={38} />
            <span className="brand-copy"><strong>CHARACTER</strong><span>ARCHIVE</span></span>
          </Link>
          <p>Suas criações. Seus mundos. Suas histórias.</p>
        </div>
        <div className="footer-links">
          <Link href="/personagens">Personagens</Link>
          <Link href="/universos">Universos</Link>
          <Link href="/historias">Histórias</Link>
          <Link href="/estudio">Estúdio</Link>
          <Link href="/biblioteca">Biblioteca</Link>
          <Link href="/sobre">Sobre o projeto</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Character Archive</span>
        <span>FEITO PARA QUEM GOSTA DE CRIAR <b>✦</b></span>
      </div>
    </footer>
  );
}
