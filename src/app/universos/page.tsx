import type { Metadata } from "next";

export const metadata: Metadata = { title: "Universos" };

const universes = [
  { initials: "CA", name: "Crônicas de Âmbar", type: "Fantasia épica", description: "Um arquipélago de reinos conectados por antigas rotas de energia, onde magia e tecnologia dividem espaço.", details: ["Regiões", "Facções", "Sistema de energia"], tone: "amber" },
  { initials: "NE", name: "Nébula Eterna", type: "Ficção científica", description: "Colônias distantes tentam reconstruir uma rede de comunicação que atravessa sistemas estelares.", details: ["Planetas", "Organizações", "Cronologia"], tone: "blue" },
  { initials: "VA", name: "Vale das Auroras", type: "Fantasia e mistério", description: "Uma terra de cidades suspensas, florestas vivas e pactos antigos entre diferentes povos.", details: ["Culturas", "Localizações", "Lendas"], tone: "violet" },
];

export default function UniversesPage() {
  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">02 — CONSTRUÇÃO DE MUNDOS</span>
        <h1>Universos sem <em>limites.</em></h1>
        <p>Desenvolva mundos completos: geografia, povos, culturas, facções, acontecimentos, sistemas de magia e as regras que mantêm tudo conectado.</p>
        <div className="page-actions"><button className="button button-primary" type="button" disabled title="Criação será habilitada em uma próxima etapa">＋ Novo universo <span className="soon-label">EM BREVE</span></button><span className="page-note">Cada universo poderá ter sua própria estrutura e colaboradores.</span></div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">MUNDOS DE EXEMPLO</span><h2>Explore universos</h2></div><span className="demo-tag">DADOS DE DEMONSTRAÇÃO</span></div>
        <div className="universe-grid">
          {universes.map((world) => (
            <article className={`universe-card ${world.tone}`} key={world.name}>
              <div className="universe-art"><div className="universe-orbit" /><span>{world.initials}</span><small>WORLD ARCHIVE</small></div>
              <div className="universe-card-body"><span className="card-overline">{world.type}</span><h3>{world.name}</h3><p>{world.description}</p><div className="tag-row">{world.details.map((detail) => <span className="tag" key={detail}>{detail}</span>)}</div></div>
              <div className="card-foot"><span>UNIVERSO ILUSTRATIVO</span><span>↗</span></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
