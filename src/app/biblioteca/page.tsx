import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Biblioteca" };
export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; tipo?: string; pagina?: string }>;
};

const PAGE_SIZE = 8;

export default async function LibraryPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().slice(0, 100);
  const allowedTypes = ["personagens", "universos", "historias"] as const;
  const type = allowedTypes.includes(params.tipo as (typeof allowedTypes)[number]) ? params.tipo! : "todos";
  const requestedPage = Number.parseInt(params.pagina ?? "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const skip = (page - 1) * PAGE_SIZE;
  const hasDatabase = Boolean(process.env.DATABASE_URL);

  const characterWhere = {
    visibility: "PUBLIC" as const,
    ...(query
      ? { OR: [
          { name: { contains: query, mode: "insensitive" as const } },
          { role: { contains: query, mode: "insensitive" as const } },
          { description: { contains: query, mode: "insensitive" as const } },
        ] }
      : {}),
  };

  const universeWhere = {
    visibility: "PUBLIC" as const,
    ...(query
      ? { OR: [
          { name: { contains: query, mode: "insensitive" as const } },
          { genre: { contains: query, mode: "insensitive" as const } },
          { description: { contains: query, mode: "insensitive" as const } },
        ] }
      : {}),
  };

  const storyWhere = {
    visibility: "PUBLIC" as const,
    ...(query
      ? { OR: [
          { title: { contains: query, mode: "insensitive" as const } },
          { category: { contains: query, mode: "insensitive" as const } },
          { summary: { contains: query, mode: "insensitive" as const } },
          { content: { contains: query, mode: "insensitive" as const } },
        ] }
      : {}),
  };

  const findCharacters = () => prisma.character.findMany({
    where: characterWhere,
    include: {
      owner: { select: { name: true } },
      universes: {
        where: { visibility: "PUBLIC" },
        select: { id: true, name: true },
        take: 2,
      },
    },
    orderBy: { updatedAt: "desc" },
    skip,
    take: PAGE_SIZE,
  });

  const findUniverses = () => prisma.universe.findMany({
    where: universeWhere,
    include: {
      owner: { select: { name: true } },
      characters: {
        where: { visibility: "PUBLIC" },
        select: { id: true, name: true },
        take: 3,
      },
    },
    orderBy: { updatedAt: "desc" },
    skip,
    take: PAGE_SIZE,
  });

  const findStories = () => prisma.story.findMany({
    where: storyWhere,
    include: { owner: { select: { name: true } } },
    orderBy: { updatedAt: "desc" },
    skip,
    take: PAGE_SIZE,
  });

  type PublicCharacter = Awaited<ReturnType<typeof findCharacters>>[number];
  type PublicUniverse = Awaited<ReturnType<typeof findUniverses>>[number];
  type PublicStory = Awaited<ReturnType<typeof findStories>>[number];

  let characterCount = 0;
  let universeCount = 0;
  let storyCount = 0;
  let characterMatchCount = 0;
  let universeMatchCount = 0;
  let storyMatchCount = 0;
  let characters: PublicCharacter[] = [];
  let universes: PublicUniverse[] = [];
  let stories: PublicStory[] = [];

  if (hasDatabase) {
    const results = await Promise.all([
      prisma.character.count({ where: { visibility: "PUBLIC" } }),
      prisma.universe.count({ where: { visibility: "PUBLIC" } }),
      prisma.story.count({ where: { visibility: "PUBLIC" } }),
      prisma.character.count({ where: characterWhere }),
      prisma.universe.count({ where: universeWhere }),
      prisma.story.count({ where: storyWhere }),
      type === "universos" || type === "historias" ? Promise.resolve([] as PublicCharacter[]) : findCharacters(),
      type === "personagens" || type === "historias" ? Promise.resolve([] as PublicUniverse[]) : findUniverses(),
      type === "personagens" || type === "universos" ? Promise.resolve([] as PublicStory[]) : findStories(),
    ]);
    characterCount = results[0];
    universeCount = results[1];
    storyCount = results[2];
    characterMatchCount = results[3];
    universeMatchCount = results[4];
    storyMatchCount = results[5];
    characters = results[6];
    universes = results[7];
    stories = results[8];
  }

  const hasResults = characters.length > 0 || universes.length > 0 || stories.length > 0;
  const hasPreviousPage = page > 1;
  const hasNextPage =
    ((type === "todos" || type === "personagens") && characterMatchCount > page * PAGE_SIZE) ||
    ((type === "todos" || type === "universos") && universeMatchCount > page * PAGE_SIZE) ||
    ((type === "todos" || type === "historias") && storyMatchCount > page * PAGE_SIZE);

  const resultCount =
    type === "personagens" ? characterMatchCount :
    type === "universos" ? universeMatchCount :
    type === "historias" ? storyMatchCount :
    characterMatchCount + universeMatchCount + storyMatchCount;

  function pageHref(targetPage: number) {
    const search = new URLSearchParams();
    if (query) search.set("q", query);
    if (type !== "todos") search.set("tipo", type);
    search.set("pagina", String(targetPage));
    return `/biblioteca?${search.toString()}`;
  }

  return (
    <main className="inner-page library-page">
      <section className="page-hero content-width">
        <span className="section-kicker">05 — BIBLIOTECA DO ARQUIVO</span>
        <h1>Explore novas <em>criações.</em></h1>
        <p>Descubra personagens, universos e histórias que seus criadores decidiram compartilhar publicamente. Conteúdo privado e não listado não aparece neste catálogo.</p>
      </section>

      <section className="content-width library-catalog">
        {!hasDatabase ? (
          <div className="data-state">
            <strong>O catálogo está aguardando a conexão com o banco.</strong>
            <p>Configure DATABASE_URL para consultar as criações públicas.</p>
          </div>
        ) : (
          <>
            <div className="library-summary">
              <article><span>♙</span><div><strong>{characterCount}</strong><small>PERSONAGENS PÚBLICOS</small></div></article>
              <article><span>◉</span><div><strong>{universeCount}</strong><small>UNIVERSOS PÚBLICOS</small></div></article>
              <article><span>▤</span><div><strong>{storyCount}</strong><small>HISTÓRIAS PÚBLICAS</small></div></article>
            </div>

            <form className="library-search" action="/biblioteca" method="get">
              <label className="library-search-field">
                <span aria-hidden="true">⌕</span>
                <input type="search" name="q" defaultValue={query} placeholder="Buscar por nome, função, gênero ou descrição..." maxLength={100} aria-label="Buscar criações públicas" />
              </label>
              <select name="tipo" defaultValue={type} aria-label="Filtrar categoria">
                <option value="todos">Todas as categorias</option>
                <option value="personagens">Personagens</option>
                <option value="universos">Universos</option>
                <option value="historias">Histórias</option>
              </select>
              <button className="button button-primary" type="submit">Buscar</button>
              {query || type !== "todos" ? <Link className="library-clear" href="/biblioteca">Limpar filtros</Link> : null}
            </form>

            <div className="library-results-heading">
              <div><span className="section-kicker">CONTEÚDO DA COMUNIDADE</span><h2>{query ? `Resultados para “${query}”` : "Criações compartilhadas"}</h2></div>
              <span className="demo-tag">{resultCount} RESULTADOS</span>
            </div>

            {hasResults ? (
              <>
                {characters.length > 0 && (
                  <section className="library-result-section">
                    <div className="library-subheading"><h3>Personagens</h3><Link href="/personagens">Ver seção completa ↗</Link></div>
                    <div className="library-result-grid">
                      {characters.map((character, index) => (
                        <article className={`character-card ${["violet", "blue", "amber"][index % 3]}`} key={character.id}>
                          <Link className="catalog-card-link" href={`/personagens/${character.id}`}>
                            <div className="character-art"><span>{character.name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>CHARACTER PROFILE</small></div>
                            <div className="character-card-body">
                              <span className="card-overline">{character.role || "Personagem"}</span><h3>{character.name}</h3><p>{character.description}</p>
                              {character.universes.length > 0 && <div className="tag-row">{character.universes.map((universe) => <span className="tag" key={universe.id}>{universe.name}</span>)}</div>}
                            </div>
                            <div className="card-foot"><span>CRIADO POR {character.owner.name.toUpperCase()}</span><span>↗</span></div>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </section>
                )}

                {universes.length > 0 && (
                  <section className="library-result-section">
                    <div className="library-subheading"><h3>Universos</h3><Link href="/universos">Ver seção completa ↗</Link></div>
                    <div className="library-result-grid">
                      {universes.map((universe, index) => (
                        <article className={`universe-card ${["amber", "blue", "violet"][index % 3]}`} key={universe.id}>
                          <Link className="catalog-card-link" href={`/universos/${universe.id}`}>
                            <div className="universe-art"><div className="universe-orbit" /><span>{universe.name.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>WORLD ARCHIVE</small></div>
                            <div className="universe-card-body">
                              <span className="card-overline">{universe.genre || "Universo ficcional"}</span><h3>{universe.name}</h3><p>{universe.description}</p>
                              {universe.characters.length > 0 && <div className="tag-row">{universe.characters.map((character) => <span className="tag" key={character.id}>{character.name}</span>)}</div>}
                            </div>
                            <div className="card-foot"><span>CRIADO POR {universe.owner.name.toUpperCase()}</span><span>↗</span></div>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </section>
                )}

                {stories.length > 0 && (
                  <section className="library-result-section">
                    <div className="library-subheading"><h3>Histórias</h3><Link href="/historias">Ver seção completa ↗</Link></div>
                    <div className="story-list library-story-list">
                      {stories.map((story, index) => (
                        <Link className="story-row story-row-link" href={`/historias/${story.id}`} key={story.id}>
                          <span className="story-number">{String(index + 1).padStart(2, "0")}</span>
                          <div className="story-row-main"><span className="card-overline">{story.category || "Narrativa"}</span><h3>{story.title}</h3>{story.summary && <p>{story.summary}</p>}<span className="story-kind">CRIADO POR {story.owner.name.toUpperCase()}</span></div>
                          <span className="story-arrow">↗</span>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <div className="data-state">
                <strong>{query ? "Nenhuma criação pública encontrada." : "Ainda não há criações públicas."}</strong>
                <p>{query ? "Tente buscar por outro termo ou remova os filtros." : "Quando alguém publicar um personagem, universo ou história, ele aparecerá aqui. Conteúdos privados e não listados permanecem fora da Biblioteca."}</p>
                {query && <Link className="button button-outline" href="/biblioteca">Limpar busca</Link>}
              </div>
            )}

            {(hasPreviousPage || hasNextPage) && (
              <nav className="library-pagination" aria-label="Paginação do catálogo">
                {hasPreviousPage ? <Link className="button button-outline button-small" href={pageHref(page - 1)}>← Anterior</Link> : <span />}
                <span>Página {page}</span>
                {hasNextPage ? <Link className="button button-outline button-small" href={pageHref(page + 1)}>Próxima →</Link> : <span />}
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}
