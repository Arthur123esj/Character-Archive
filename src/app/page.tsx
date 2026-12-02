"use client";

import { useMemo, useState } from "react";

type IconName = "arrow" | "search" | "sparkle" | "book" | "users" | "globe" | "layers" | "copy" | "check" | "plus" | "menu" | "close" | "shield" | "chevron";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "arrow":
      return <svg {...common}><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
    case "search":
      return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
    case "sparkle":
      return <svg {...common}><path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>;
    case "book":
      return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" /><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" /></svg>;
    case "users":
      return <svg {...common}><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" /><circle cx="9.5" cy="7.5" r="3.5" /><path d="M17 11a3.5 3.5 0 0 0 0-7M21 20v-1.5a4 4 0 0 0-3-3.87" /></svg>;
    case "globe":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
    case "layers":
      return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></svg>;
    case "copy":
      return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case "plus":
      return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
    case "menu":
      return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case "close":
      return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case "shield":
      return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>;
    case "chevron":
      return <svg {...common}><path d="m7 10 5 5 5-5" /></svg>;
    default:
      return null;
  }
}

type CatalogItem = {
  id: number;
  type: "character" | "universe";
  eyebrow: string;
  title: string;
  description: string;
  symbol: string;
  tags: string[];
  accent: string;
};

const catalogItems: CatalogItem[] = [
  {
    id: 1,
    type: "character",
    eyebrow: "PERSONAGEM EM DESTAQUE",
    title: "Íris Valen",
    description: "Uma cartógrafa de memórias que procura as cidades apagadas dos mapas.",
    symbol: "IV",
    tags: ["Fantasia", "Exploradora"],
    accent: "lavender",
  },
  {
    id: 2,
    type: "universe",
    eyebrow: "UNIVERSO EM DESTAQUE",
    title: "Crônicas de Âmbar",
    description: "Um arquipélago de reinos conectados por antigas rotas de energia.",
    symbol: "CA",
    tags: ["Fantasia", "Worldbuilding"],
    accent: "amber",
  },
  {
    id: 3,
    type: "character",
    eyebrow: "PERSONAGEM EM DESTAQUE",
    title: "Noah Kade",
    description: "Um mecânico espacial que escuta sinais vindos de uma estrela morta.",
    symbol: "NK",
    tags: ["Ficção científica", "Aventura"],
    accent: "blue",
  },
];

const storyItems = [
  {
    title: "A cidade que esqueceu o próprio nome",
    type: "Conto • Fantasia",
    description: "Uma história sobre lembranças perdidas, mapas incompletos e promessas antigas.",
    initials: "01",
  },
  {
    title: "Sinal na última órbita",
    type: "Aventura • Ficção científica",
    description: "A tripulação recebe uma transmissão que não deveria existir.",
    initials: "02",
  },
  {
    title: "O arquivo das marés",
    type: "Crônica • Mistério",
    description: "Pequenos registros revelam uma disputa escondida há gerações.",
    initials: "03",
  },
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<"all" | "character" | "universe">("all");
  const [search, setSearch] = useState("");
  const [selectedContext, setSelectedContext] = useState({ arthur: true, lyra: false, universe: true });
  const [copyState, setCopyState] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");
    return catalogItems.filter((item) => {
      const matchesType = activeFilter === "all" || item.type === activeFilter;
      const searchable = [item.title, item.description, item.eyebrow, ...item.tags].join(" ").toLocaleLowerCase("pt-BR");
      return matchesType && (!normalizedSearch || searchable.includes(normalizedSearch));
    });
  }, [activeFilter, search]);

  const contextText = [
    "CHARACTER ARCHIVE | CONTEXTO PARA CRIAÇÃO DE HISTÓRIA",
    selectedContext.universe ? "UNIVERSO: Crônicas de Âmbar. Um mundo de ilhas-reino conectadas por rotas de energia. A tecnologia e a magia coexistem, e antigas alianças influenciam a política atual." : "",
    selectedContext.arthur ? "PERSONAGEM: Arthur, o Arquiteto Arcano. Artífice de Combate que manifesta éter em armas, ferramentas e estruturas. É livre, leal às pessoas que considera família e prefere adaptar seu arsenal a cada desafio." : "",
    selectedContext.lyra ? "PERSONAGEM: Lyra. Uma guardiã das rotas de energia, observadora e estrategista, que protege viajantes entre os reinos." : "",
    "INSTRUÇÕES: Preserve as características, motivações, habilidades e limitações descritas. Não invente poderes ou fatos estabelecidos sem apresentá-los como novidades da narrativa.",
  ].filter(Boolean).join("\n\n");

  async function copyContext() {
    try {
      await navigator.clipboard.writeText(contextText);
      setCopyState("Contexto copiado!");
    } catch {
      setCopyState("Não foi possível copiar automaticamente. Selecione e copie o texto da prévia.");
    }
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  return (
    <main id="inicio">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" onClick={closeMobileMenu} aria-label="Character Archive, início">
            <span className="brand-mark">C<span>.</span></span>
            <span className="brand-name">CHARACTER <strong>ARCHIVE</strong></span>
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={21} />
          </button>

          <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
            <a href="#explorar" onClick={closeMobileMenu}>Explorar</a>
            <a href="#personagens" onClick={closeMobileMenu}>Personagens</a>
            <a href="#universos" onClick={closeMobileMenu}>Universos</a>
            <a href="#historias" onClick={closeMobileMenu}>Histórias</a>
            <a href="#estudio" onClick={closeMobileMenu}>Estúdio</a>
          </nav>

          <div className="header-actions">
            <span className="language-chip">PT-BR <Icon name="chevron" size={13} /></span>
            <a className="button button-small button-outline" href="#comecar">Entrar</a>
            <a className="button button-small button-primary" href="#comecar">Começar <Icon name="arrow" size={15} /></a>
          </div>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow-pill"><span className="eyebrow-dot" /> UM LUGAR PARA IMAGINAÇÃO GANHAR FORMA</div>
            <h1>Personagens.<br />Mundos. <em>Histórias.</em></h1>
            <p className="hero-description">
              Dê vida às suas ideias, construa universos completos e compartilhe suas criações com pessoas que também gostam de imaginar sem limites.
            </p>
            <div className="hero-actions">
              <a className="button button-primary button-large" href="#explorar">Explorar o arquivo <Icon name="arrow" size={17} /></a>
              <a className="text-link" href="#como-funciona">Conhecer a plataforma <span>↗</span></a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true"><span>✦</span><span>✧</span><span>◈</span></div>
              <p><strong>Um arquivo para suas ideias.</strong><br />Criado por quem ama criar.</p>
            </div>
          </div>

          <div className="hero-art" aria-label="Ilustração abstrata de personagens, universos e histórias">
            <div className="art-glow art-glow-one" />
            <div className="art-glow art-glow-two" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core"><span>CA</span><small>ARCHIVE</small></div>
            <div className="floating-card floating-card-character">
              <span className="floating-icon lavender-icon">✧</span>
              <span><small>PERSONAGEM</small><strong>Identidade & essência</strong></span>
            </div>
            <div className="floating-card floating-card-world">
              <span className="floating-icon amber-icon">◈</span>
              <span><small>UNIVERSO</small><strong>Um mundo inteiro</strong></span>
            </div>
            <div className="floating-card floating-card-story">
              <span className="floating-icon blue-icon">▤</span>
              <span><small>HISTÓRIA</small><strong>Uma nova aventura</strong></span>
            </div>
            <div className="art-caption"><span className="caption-line" /> CRIE. CONECTE. COMPARTILHE.</div>
          </div>
        </div>
        <div className="hero-bottom-line"><span>01 / 05</span><span>UM UNIVERSO DE POSSIBILIDADES</span><span>ROLE PARA EXPLORAR ↓</span></div>
      </section>

      <section className="intro-section" id="como-funciona">
        <div className="section-kicker">01 — A PLATAFORMA</div>
        <div className="intro-grid">
          <h2>Suas ideias merecem<br /><em>um lugar próprio.</em></h2>
          <p>O Character Archive reúne tudo o que faz parte do seu processo criativo. Organize fichas, conecte personagens a mundos, registre aventuras e descubra criações de outras pessoas.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon feature-violet"><Icon name="users" size={22} /></div>
            <span className="feature-number">01</span>
            <h3>Personagens com profundidade</h3>
            <p>Crie fichas detalhadas ou use o editor livre para registrar cada aspecto da sua criação.</p>
            <a href="#personagens">Conhecer personagens <Icon name="arrow" size={15} /></a>
          </article>
          <article className="feature-card">
            <div className="feature-icon feature-amber"><Icon name="globe" size={22} /></div>
            <span className="feature-number">02</span>
            <h3>Universos completos</h3>
            <p>Construa geografia, culturas, cronologias, organizações e as regras do seu mundo.</p>
            <a href="#universos">Conhecer universos <Icon name="arrow" size={15} /></a>
          </article>
          <article className="feature-card">
            <div className="feature-icon feature-blue"><Icon name="book" size={22} /></div>
            <span className="feature-number">03</span>
            <h3>Histórias que se conectam</h3>
            <p>Publique narrativas, registre aventuras e compartilhe conversas relacionadas às suas criações.</p>
            <a href="#historias">Conhecer histórias <Icon name="arrow" size={15} /></a>
          </article>
        </div>
      </section>

      <section className="explore-section" id="explorar">
        <div className="section-heading">
          <div><div className="section-kicker">02 — EXPLORE A COMUNIDADE</div><h2>Ideias que já estão <em>ganhando vida.</em></h2></div>
          <p>Uma prévia ilustrativa do que você poderá descobrir e compartilhar no arquivo.</p>
        </div>
        <div className="catalog-toolbar">
          <div className="filter-tabs" role="group" aria-label="Filtrar conteúdo">
            <button className={activeFilter === "all" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("all")} type="button">Tudo</button>
            <button className={activeFilter === "character" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("character")} type="button">Personagens</button>
            <button className={activeFilter === "universe" ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter("universe")} type="button">Universos</button>
          </div>
          <label className="search-field">
            <Icon name="search" size={17} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar no arquivo..." aria-label="Buscar no arquivo" />
            <kbd>⌕</kbd>
          </label>
        </div>
        <div className="catalog-grid">
          {filteredItems.map((item) => (
            <article className={"catalog-card " + item.accent} key={item.id}>
              <div className="catalog-art">
                <span className="catalog-symbol">{item.symbol}</span>
                <span className="catalog-type">{item.type === "character" ? "PERSONAGEM" : "UNIVERSO"}</span>
                <span className="catalog-star">✦</span>
              </div>
              <div className="catalog-content">
                <div className="catalog-eyebrow">{item.eyebrow}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
              <div className="catalog-foot"><span>EXEMPLO ILUSTRATIVO</span><span className="round-arrow"><Icon name="arrow" size={16} /></span></div>
            </article>
          ))}
          {filteredItems.length === 0 && <div className="empty-state">Nenhum resultado nesta prévia. Tente outro termo ou filtro.</div>}
        </div>
        <div className="section-bottom-note"><span>CONTEÚDO DE DEMONSTRAÇÃO</span><span>O catálogo real será conectado ao banco de dados em uma próxima etapa.</span></div>
      </section>

      <section className="split-section" id="personagens">
        <div className="split-visual character-visual">
          <div className="visual-ring ring-a" /><div className="visual-ring ring-b" />
          <div className="character-monogram">P<span>.</span></div>
          <div className="visual-label"><span>ARQUIVO 001</span><strong>Identidade em construção</strong></div>
        </div>
        <div className="split-copy">
          <div className="section-kicker">03 — PERSONAGENS</div>
          <h2>Mais do que uma ficha.<br /><em>Uma identidade.</em></h2>
          <p>Registre aparência, personalidade, habilidades, poderes, relações e história. Comece com um modelo guiado ou crie seus próprios campos e seções.</p>
          <ul className="check-list"><li><Icon name="check" size={16} /> Editor guiado e editor livre</li><li><Icon name="check" size={16} /> Personagens públicos, privados ou não listados</li><li><Icon name="check" size={16} /> Relações com outros personagens e universos</li></ul>
          <a className="button button-dark" href="#comecar">Criar um personagem <Icon name="arrow" size={16} /></a>
        </div>
      </section>

      <section className="split-section split-reverse" id="universos">
        <div className="split-visual universe-visual">
          <div className="planet planet-one" /><div className="planet planet-two" /><div className="planet planet-three" />
          <div className="universe-stamp">WORLD<br /><strong>BUILDING</strong><span>EST. YOUR OWN</span></div>
          <div className="visual-label"><span>ARQUIVO 002</span><strong>Um mundo conectado</strong></div>
        </div>
        <div className="split-copy">
          <div className="section-kicker">04 — UNIVERSOS</div>
          <h2>Construa o mundo.<br /><em>Defina suas regras.</em></h2>
          <p>Crie universos como mundos completos. Organize regiões, culturas, facções, acontecimentos, sistemas de magia, tecnologias e tudo o que faz seu cenário ser único.</p>
          <ul className="check-list"><li><Icon name="check" size={16} /> Geografia, lugares e organizações</li><li><Icon name="check" size={16} /> História, cronologia e acontecimentos</li><li><Icon name="check" size={16} /> Colaboração com outros criadores</li></ul>
          <a className="button button-dark" href="#comecar">Criar um universo <Icon name="arrow" size={16} /></a>
        </div>
      </section>

      <section className="stories-section" id="historias">
        <div className="section-heading">
          <div><div className="section-kicker">05 — HISTÓRIAS E CRÔNICAS</div><h2>Toda criação tem uma <em>história.</em></h2></div>
          <p>Compartilhe textos originais ou adicione links para conversas e aventuras hospedadas em outras plataformas.</p>
        </div>
        <div className="stories-grid">
          {storyItems.map((story) => (
            <article className="story-card" key={story.title}>
              <div className="story-top"><span className="story-index">{story.initials}</span><span className="story-bookmark">✧</span></div>
              <div className="story-type">{story.type}</div>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
              <div className="story-bottom"><span>HISTÓRIA DE EXEMPLO</span><Icon name="arrow" size={16} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-section" id="estudio">
        <div className="studio-copy">
          <div className="section-kicker light-kicker">06 — ESTÚDIO DE HISTÓRIAS</div>
          <h2>Leve seus mundos<br />para a <em>sua IA.</em></h2>
          <p>Escolha personagens e universos que autorizem esse uso. O Character Archive organiza as informações em um contexto pronto para copiar e colar na ferramenta de IA que você já utiliza.</p>
          <div className="studio-points"><span><Icon name="check" size={15} /> Sem IA integrada</span><span><Icon name="check" size={15} /> Sem cobrança de tokens</span><span><Icon name="check" size={15} /> Você escolhe sua ferramenta</span></div>
        </div>
        <div className="context-panel">
          <div className="context-panel-head"><div><span className="panel-dot" /><strong>GERADOR DE CONTEXTO</strong></div><span className="panel-label">PRÉVIA INTERATIVA</span></div>
          <p className="context-instruction">Selecione o que deseja incluir no contexto:</p>
          <label className="context-option"><input type="checkbox" checked={selectedContext.universe} onChange={(event) => setSelectedContext((current) => ({ ...current, universe: event.target.checked }))} /><span className="context-option-icon amber-icon">◈</span><span><strong>Crônicas de Âmbar</strong><small>Universo • Regras e ambientação</small></span><span className="option-check"><Icon name="check" size={13} /></span></label>
          <label className="context-option"><input type="checkbox" checked={selectedContext.arthur} onChange={(event) => setSelectedContext((current) => ({ ...current, arthur: event.target.checked }))} /><span className="context-option-icon lavender-icon">✧</span><span><strong>Arthur, o Arquiteto Arcano</strong><small>Personagem • Poderes e personalidade</small></span><span className="option-check"><Icon name="check" size={13} /></span></label>
          <label className="context-option"><input type="checkbox" checked={selectedContext.lyra} onChange={(event) => setSelectedContext((current) => ({ ...current, lyra: event.target.checked }))} /><span className="context-option-icon blue-icon">◇</span><span><strong>Lyra</strong><small>Personagem • Guardiã das rotas</small></span><span className="option-check"><Icon name="check" size={13} /></span></label>
          <div className="context-preview"><div className="preview-top"><span>PRÉVIA DO CONTEXTO</span><span>TXT</span></div><p>{contextText}</p></div>
          <button className="button button-primary copy-button" onClick={copyContext} type="button"><Icon name="copy" size={16} /> Copiar contexto <Icon name="arrow" size={15} /></button>
          {copyState && <p className="copy-feedback" role="status">{copyState}</p>}
          <p className="demo-disclaimer">Demonstração com dados fictícios. A seleção real será conectada às criações públicas e autorizadas após a implementação do banco de dados.</p>
        </div>
      </section>

      <section className="community-section" id="comecar">
        <div className="community-orb"><span>CA</span></div>
        <div className="section-kicker">07 — SUA PRÓXIMA IDEIA COMEÇA AQUI</div>
        <h2>O próximo universo<br />pode ser <em>o seu.</em></h2>
        <p>Organize suas criações, descubra novos mundos e compartilhe histórias com a comunidade.</p>
        <a className="button button-primary button-large" href="#inicio">Voltar ao início <Icon name="arrow" size={17} /></a>
        <span className="launch-note">PRIMEIRA VERSÃO EM DESENVOLVIMENTO</span>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark">C<span>.</span></span><span className="brand-name">CHARACTER <strong>ARCHIVE</strong></span></a>
        <p>Suas criações. Seus mundos. Suas histórias.</p>
        <div className="footer-bottom"><span>© 2026 Character Archive</span><span>FEITO PARA QUEM GOSTA DE CRIAR <b>✦</b></span></div>
      </footer>
    </main>
  );
}
