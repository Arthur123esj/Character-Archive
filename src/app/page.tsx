import Link from "next/link";

const spaces = [
  {
    href: "/personagens",
    title: "Personagens",
    description: "Crie fichas detalhadas, poderes, atributos, equipamentos e muito mais.",
    icon: "♙",
    tone: "character",
  },
  {
    href: "/universos",
    title: "Universos",
    description: "Construa mundos, nações, culturas, facções e sistemas únicos.",
    icon: "◉",
    tone: "universe",
  },
  {
    href: "/historias",
    title: "Histórias",
    description: "Escreva e organize narrativas, aventuras e linhas do tempo.",
    icon: "▤",
    tone: "stories",
  },
  {
    href: "/estudio",
    title: "Estúdio",
    description: "Prepare contextos e leve suas criações para a IA que você já utiliza.",
    icon: "✒",
    tone: "studio",
  },
];

const benefits = [
  { title: "Organização total", description: "Tudo o que você cria em um só lugar.", icon: "ϟ" },
  { title: "Alta personalização", description: "Modelos flexíveis para qualquer estilo.", icon: "▱" },
  { title: "Compartilhamento", description: "Mostre seus projetos para outros criadores.", icon: "♧" },
  { title: "Expansão contínua", description: "Novas ferramentas e recursos ao longo do tempo.", icon: "∞" },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-image" />
        <div className="home-hero-shade" />
        <div className="hero-content content-width">
          <div className="hero-copy">
            <span className="hero-kicker">CHARACTER ARCHIVE</span>
            <h1>Crie. Organize.<br />Expanda seus <em>mundos.</em></h1>
            <div className="gold-divider"><span /></div>
            <p>Seu repositório definitivo para personagens, universos, histórias e ideias. Construa, documente e dê vida às suas criações em um só lugar.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/cadastro">＋ Começar agora</Link>
              <Link className="button button-outline button-large" href="/sobre">▷ Como funciona</Link>
            </div>
          </div>
        </div>
        <div className="home-space-grid content-width">
          {spaces.map((space) => (
            <Link className={`home-space-card ${space.tone}`} href={space.href} key={space.href}>
              <span className="home-space-icon">{space.icon}</span>
              <span className="home-space-copy"><strong>{space.title}</strong><small>{space.description}</small></span>
              <span className="home-space-arrow">›</span>
            </Link>
          ))}
        </div>
        <div className="hero-bottom content-width"><span>01 / 04</span><span>UM ARQUIVO PARA SUAS IDEIAS</span><span>EXPLORE O CHARACTER ARCHIVE ↓</span></div>
      </section>

      <section className="benefits-section content-width">
        <div className="ornament-heading"><span /><h2>Por que usar o Character Archive?</h2><span /></div>
        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-item" key={benefit.title}>
              <span className="benefit-icon">{benefit.icon}</span>
              <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-discover content-width">
        <div><span className="section-kicker">EXPLORE O ARQUIVO</span><h2>Cada criação merece<br /><em>seu próprio espaço.</em></h2></div>
        <p>Entre em cada área para organizar suas ideias com liberdade. As páginas são independentes, mas todas fazem parte do mesmo arquivo.</p>
        <Link className="button button-outline" href="/biblioteca">Abrir biblioteca ↗</Link>
      </section>
    </main>
  );
}
