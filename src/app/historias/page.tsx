import type { Metadata } from "next";

export const metadata: Metadata = { title: "Histórias" };

const stories = [
  { number: "01", title: "A cidade que esqueceu o próprio nome", category: "Conto • Fantasia", summary: "Uma cartógrafa encontra uma cidade que desapareceu de todos os mapas, menos do seu caderno.", kind: "Texto de exemplo" },
  { number: "02", title: "Sinal na última órbita", category: "Aventura • Ficção científica", summary: "Uma tripulação recebe uma transmissão que parece vir de uma estrela que deixou de existir.", kind: "Conceito de aventura" },
  { number: "03", title: "O arquivo das marés", category: "Crônica • Mistério", summary: "Registros encontrados em uma biblioteca costeira revelam uma disputa escondida há gerações.", kind: "Crônica de exemplo" },
];

export default function StoriesPage() {
  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">03 — BIBLIOTECA DE NARRATIVAS</span>
        <h1>Histórias que <em>conectam.</em></h1>
        <p>Publique textos originais, organize aventuras por capítulos e compartilhe links de conversas externas relacionadas aos seus personagens e universos.</p>
        <div className="page-actions"><button className="button button-primary" type="button" disabled title="Criação será habilitada em uma próxima etapa">＋ Nova história <span className="soon-label">EM BREVE</span></button><span className="page-note">Você poderá associar cada história a personagens e universos.</span></div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">LEITURA EM DESTAQUE</span><h2>Do arquivo de histórias</h2></div><span className="demo-tag">DADOS DE DEMONSTRAÇÃO</span></div>
        <div className="story-list">
          {stories.map((story) => (
            <article className="story-row" key={story.number}>
              <span className="story-number">{story.number}</span>
              <div className="story-row-main"><span className="card-overline">{story.category}</span><h3>{story.title}</h3><p>{story.summary}</p><span className="story-kind">{story.kind}</span></div>
              <span className="story-arrow">↗</span>
            </article>
          ))}
        </div>
        <div className="external-note"><span className="external-icon">↗</span><div><strong>Conversas compartilhadas</strong><p>Também será possível adicionar links de conversas públicas do ChatGPT e de outros serviços, para que leitores possam abrir a aventura na plataforma original.</p></div></div>
      </section>
    </main>
  );
}
