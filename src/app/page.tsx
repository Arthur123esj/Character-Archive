import Link from "next/link";
import Image from "next/image";

const spaces = [
  { href: "/personagens", number: "01", title: "Personagens", text: "Crie fichas completas com aparência, personalidade, poderes, relações e história.", icon: "✧", tone: "violet" },
  { href: "/universos", number: "02", title: "Universos", text: "Construa mundos com geografia, culturas, facções, cronologias e regras próprias.", icon: "◉", tone: "amber" },
  { href: "/historias", number: "03", title: "Histórias", text: "Organize narrativas, aventuras e conversas relacionadas às suas criações.", icon: "▤", tone: "blue" },
  { href: "/estudio", number: "04", title: "Estúdio de Histórias", text: "Monte contextos com criações autorizadas e leve tudo para a IA que você já utiliza.", icon: "✦", tone: "green" },
];

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-atmosphere" />
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> UM ARQUIVO PARA A IMAGINAÇÃO</div>
            <h1>Crie, organize e explore <em>seus mundos.</em></h1>
            <p>Um espaço para dar forma às suas ideias, desenvolver personagens, construir universos e guardar as histórias que nascem deles.</p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/personagens">Explorar o arquivo <span>↗</span></Link>
              <Link className="button button-outline button-large" href="/sobre">Conhecer o projeto</Link>
            </div>
            <div className="hero-note"><span>✦</span> Personagens • Universos • Histórias • Criatividade</div>
          </div>
          <div className="hero-emblem" aria-hidden="true">
            <div className="emblem-orbit orbit-a" />
            <div className="emblem-orbit orbit-b" />
            <div className="emblem-glow" />
            <Image src="/character-archive-mark.svg" alt="" width={190} height={190} priority />
            <span>CHARACTER<br/><strong>ARCHIVE</strong></span>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span>SEU ESPAÇO DE CRIAÇÃO</span><span>EXPLORE ABAIXO ↓</span></div>
      </section>

      <section className="home-spaces content-width">
        <div className="section-heading">
          <div><span className="section-kicker">EXPLORE O ARQUIVO</span><h2>Um espaço para cada <em>criação.</em></h2></div>
          <p>As áreas do Character Archive são separadas para deixar cada parte do seu processo criativo organizada.</p>
        </div>
        <div className="space-grid">
          {spaces.map((space) => (
            <Link className={`space-card ${space.tone}`} href={space.href} key={space.href}>
              <div className="space-card-top"><span className="space-icon">{space.icon}</span><span className="space-number">{space.number}</span></div>
              <h3>{space.title}</h3>
              <p>{space.text}</p>
              <span className="space-link">Acessar seção <b>↗</b></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-about-band">
        <div className="content-width about-band-inner">
          <div>
            <span className="section-kicker">FEITO PARA CRIADORES</span>
            <h2>Suas ideias merecem<br/><em>um lugar próprio.</em></h2>
          </div>
          <p>O Character Archive está sendo desenvolvido para unir organização, liberdade criativa e colaboração. Cada criador poderá decidir como estruturar e compartilhar suas próprias criações.</p>
          <Link className="button button-primary" href="/sobre">Saiba mais sobre o projeto <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
