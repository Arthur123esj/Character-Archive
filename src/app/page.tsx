import Image from "next/image";
import Link from "next/link";

const spaces = [
  {
    href: "/personagens",
    title: "Personagens",
    description: "Registre aparência, personalidade, habilidades, história e detalhes de cada criação.",
    icon: "♙",
    tone: "character",
    number: "01",
  },
  {
    href: "/universos",
    title: "Universos",
    description: "Desenhe cenários, culturas, facções, lugares e as regras dos seus mundos.",
    icon: "◉",
    tone: "universe",
    number: "02",
  },
  {
    href: "/historias",
    title: "Histórias",
    description: "Mantenha suas aventuras, ideias narrativas e acontecimentos em ordem.",
    icon: "▤",
    tone: "stories",
    number: "03",
  },
  {
    href: "/estudio",
    title: "Estúdio",
    description: "Prepare e organize o contexto das suas criações para usar em outras ferramentas.",
    icon: "✧",
    tone: "studio",
    number: "04",
  },
];

const benefits = [
  {
    title: "Tudo conectado",
    description: "Relacione personagens aos universos em que suas histórias acontecem.",
    icon: "⌘",
  },
  {
    title: "Privacidade sob controle",
    description: "Escolha o que fica particular e o que pode ser descoberto por outras pessoas.",
    icon: "◇",
  },
  {
    title: "Detalhes preservados",
    description: "Guarde informações importantes sem depender da memória ou de anotações soltas.",
    icon: "✦",
  },
  {
    title: "Feito para crescer",
    description: "Comece com uma ficha e amplie seu arquivo conforme suas ideias evoluem.",
    icon: "∞",
  },
];

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="home-hero-image" aria-hidden="true" />
        <div className="home-hero-shade" aria-hidden="true" />

        <div className="hero-content content-width">
          <div className="hero-copy">
            <span className="hero-kicker"><i aria-hidden="true" /> UM ARQUIVO PARA CRIADORES</span>
            <h1>Suas ideias merecem<br /><em>um universo inteiro.</em></h1>
            <div className="gold-divider"><span /></div>
            <p>
              Crie personagens, construa mundos e organize suas histórias.
              Reúna cada detalhe em um espaço feito para acompanhar a evolução
              das suas criações.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary button-large" href="/cadastro">
                Criar meu arquivo <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline button-large" href="/personagens">
                Explorar criações
              </Link>
            </div>
            <div className="hero-traits">
              <span><b>✦</b> Personagens</span>
              <span><b>✦</b> Universos</span>
              <span><b>✦</b> Histórias</span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-aura" />
            <div className="hero-art-ring hero-art-ring-one" />
            <div className="hero-art-ring hero-art-ring-two" />
            <div className="hero-art-ring hero-art-ring-three" />
            <div className="hero-art-core">
              <Image
                src="/character-archive-mark.svg"
                alt=""
                width={190}
                height={190}
                priority
              />
            </div>
            <span className="hero-art-label hero-art-label-top">IMAGINE</span>
            <span className="hero-art-label hero-art-label-right">CONSTRUA</span>
            <span className="hero-art-label hero-art-label-bottom">PRESERVE</span>
            <span className="hero-art-label hero-art-label-left">EXPANDA</span>
            <span className="hero-art-caption">O SEU PRÓXIMO MUNDO COMEÇA AQUI</span>
          </div>
        </div>

        <div className="home-space-grid content-width">
          {spaces.map((space) => (
            <Link className={`home-space-card ${space.tone}`} href={space.href} key={space.href}>
              <span className="home-space-number">{space.number}</span>
              <span className="home-space-icon" aria-hidden="true">{space.icon}</span>
              <span className="home-space-copy">
                <strong>{space.title}</strong>
                <small>{space.description}</small>
              </span>
              <span className="home-space-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>

        <div className="hero-bottom content-width">
          <span>CHARACTER ARCHIVE</span>
          <span>UM LUGAR PARA CADA IDEIA</span>
          <Link href="#explore">DESCUBRA O ARQUIVO ↓</Link>
        </div>
      </section>

      <section className="benefits-section content-width">
        <div className="ornament-heading">
          <span />
          <div>
            <small>MAIS DO QUE UM LUGAR PARA ANOTAR</small>
            <h2>Um arquivo para dar forma à imaginação</h2>
          </div>
          <span />
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <article className="benefit-item" key={benefit.title}>
              <span className="benefit-index">0{index + 1}</span>
              <span className="benefit-icon" aria-hidden="true">{benefit.icon}</span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-discover content-width" id="explore">
        <div className="home-discover-ornament" aria-hidden="true">✧</div>
        <div className="home-discover-copy">
          <span className="section-kicker">SUA PRÓXIMA CRIAÇÃO COMEÇA COM UMA IDEIA</span>
          <h2>Transforme uma ideia solta em algo <em>que permanece.</em></h2>
        </div>
        <p>
          Abra seu arquivo, registre a primeira criação e construa aos poucos
          um acervo que tenha a sua identidade.
        </p>
        <Link className="button button-primary" href="/cadastro">
          Começar agora <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
