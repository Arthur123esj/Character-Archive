import type { Metadata } from "next";

export const metadata: Metadata = { title: "Biblioteca" };

const collections = [
  { href: "/personagens", title: "Personagens", description: "Perfis, protagonistas, antagonistas e NPCs.", count: "ARQUIVO 01", icon: "♙" },
  { href: "/universos", title: "Universos", description: "Mundos, regiões, civilizações e sistemas.", count: "ARQUIVO 02", icon: "◉" },
  { href: "/historias", title: "Histórias", description: "Narrativas, crônicas, campanhas e aventuras.", count: "ARQUIVO 03", icon: "▤" },
];

export default function LibraryPage() {
  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">05 — BIBLIOTECA DO ARQUIVO</span>
        <h1>Explore novas <em>criações.</em></h1>
        <p>A Biblioteca reúne as áreas públicas do Character Archive. Descubra personagens, conheça universos e encontre histórias criadas pela comunidade.</p>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">NAVEGUE POR CATEGORIA</span><h2>O que você quer descobrir?</h2></div><span className="demo-tag">ESTRUTURA DE DEMONSTRAÇÃO</span></div>
        <div className="library-grid">
          {collections.map((item) => (
            <a className="library-card" href={item.href} key={item.href}>
              <span className="library-card-icon">{item.icon}</span>
              <span className="library-card-count">{item.count}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="library-card-link">Explorar seção ↗</span>
            </a>
          ))}
        </div>
        <div className="library-note"><span>✦</span><p>O catálogo público será conectado ao banco de dados quando o sistema de contas, permissões e publicação estiver pronto.</p></div>
      </section>
    </main>
  );
}
