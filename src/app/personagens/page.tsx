import type { Metadata } from "next";

export const metadata: Metadata = { title: "Personagens" };

const examples = [
  { initials: "IV", name: "Íris Valen", role: "Cartógrafa de memórias", description: "Procura cidades apagadas dos mapas e registra lembranças que o tempo tentou esconder.", tags: ["Fantasia", "Exploração"], tone: "violet" },
  { initials: "NK", name: "Noah Kade", role: "Mecânico espacial", description: "Conserta naves em rotas esquecidas e recebe sinais vindos de uma estrela morta.", tags: ["Ficção científica", "Aventura"], tone: "blue" },
  { initials: "MA", name: "Mira Aster", role: "Guardião das bibliotecas", description: "Protege arquivos que guardam versões diferentes da história de seu mundo.", tags: ["Mistério", "Magia"], tone: "amber" },
];

export default function CharactersPage() {
  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">01 — ARQUIVO DE PERSONAGENS</span>
        <h1>Personagens com <em>identidade.</em></h1>
        <p>Crie fichas detalhadas, organize habilidades e relações, e acompanhe a história de cada personagem em um só lugar.</p>
        <div className="page-actions"><button className="button button-primary" type="button" disabled title="Cadastro será habilitado em uma próxima etapa">＋ Novo personagem <span className="soon-label">EM BREVE</span></button><span className="page-note">A criação de personagens estará disponível nas próximas etapas.</span></div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">PRÉVIA DO ARQUIVO</span><h2>Personagens em destaque</h2></div><span className="demo-tag">DADOS DE DEMONSTRAÇÃO</span></div>
        <div className="character-grid">
          {examples.map((item) => (
            <article className={`character-card ${item.tone}`} key={item.name}>
              <div className="character-art"><span>{item.initials}</span><small>CHARACTER PROFILE</small></div>
              <div className="character-card-body"><span className="card-overline">{item.role}</span><h3>{item.name}</h3><p>{item.description}</p><div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
              <div className="card-foot"><span>EXEMPLO ILUSTRATIVO</span><span>◈</span></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
