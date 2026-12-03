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
  const type = params.tipo === "personagens" || params.tipo === "universos" ? params.tipo : "todos";
  const requestedPage = Number.parseInt(params.pagina ?? "1", 10);
  const page = Number.isFinite(requestedPage) ? Math.max(1, requestedPage) : 1;
  const skip = (page - 1) * PAGE_SIZE;
  const hasDatabase = Boolean(process.env.DATABASE_URL);

  const characterWhere = {
    visibility: "PUBLIC" as const,
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" as const } },
            { role: { contains: query, mode: "insensitive" as const } },
            { description: { contains: query, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const universeWhere = {
    visibility: "PUBLIC" as const,
    ...(query
      ? {
          OR: [
            { name: { contains: query, mode: "insensitive" as const } },
            { genre: { contains: query, mode: "insensitive" as const } },
            { description: { contains: query, mode: "insensitive" as const } },
          ],
        }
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

  type PublicCharacter = Awaited<ReturnType<typeof findCharacters>>[number];
  type PublicUniverse = Awaited<ReturnType<typeof findUniverses>>[number];

  let characterCount = 0;
  let universeCount = 0;
  let characterMatchCount = 0;
  let universeMatchCount = 0;
  let characters: PublicCharacter[] = [];
  let universes: PublicUniverse[] = [];

  if (hasDatabase) {
    const results = await Promise.all([
      prisma.character.count({ where: { visibility: "PUBLIC" } }),
      prisma.universe.count({ where: { visibility: "PUBLIC" } }),
      prisma.character.count({ where: characterWhere }),
      prisma.universe.count({ where: universeWhere }),
      type === "universos" ? Promise.resolve([] as PublicCharacter[]) : findCharacters(),
      type === "personagens" ? Promise.resolve([] as PublicUniverse[]) : findUniverses(),
    ]);
    characterCount = results[0];
    universeCount = results[1];
    characterMatchCount = results[2];
    universeMatchCount = results[3];
    characters = results[4];
    universes = results[5];
  }

  const hasResults = characters.length > 0 || universes.length > 0;
  const hasPreviousPage = page > 1;
  const hasNextPage =
    (type !== "universos" && characterMatchCount > page * PAGE_SIZE) ||
    (type !== "personagens" && universeMatchCount > page * PAGE_SIZE);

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
        <p>
          Descubra personagens e universos que seus criadores decidiram compartilhar
          publicamente. Conteúdo privado e não listado não aparece neste catálogo.
        </p>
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
            </div>

            <form className="library-search" action="/biblioteca" method="get">
              <label className="library-search-field">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  name="q"
                  defaultValue={query}
                  placeholder="Buscar por nome, função, gênero ou descrição..."
                  maxLength={100}
                  aria-label="Buscar criações públicas"
                />
              </label>
              <select name="tipo" defaultValue={type} aria-label="Filtrar categoria">
                <option value="todos">Todas as categorias</option>
                <option value="personagens">Personagens</option>
                <option value="universos">Universos</option>
              </select>
              <button className="button button-primary" type="submit">Buscar</button>
              {query || type !== "todos" ? <Link className="library-clear" href="/biblioteca">Limpar filtros</Link> : null}
            </form>

            <div className="library-results-heading">
              <div>
                <span className="section-kicker">CONTEÚDO DA COMUNIDADE</span>
                <h2>{query ? `Resultados para “${query}”` : "Criações compartilhadas"}</h2>
              </div>
              <span className="demo-tag">{type === "personagens" ? characterMatchCount : type === "universos" ? universeMatchCount : characterMatchCount + universeMatchCount} RESULTADOS</span>
            </div>

            {hasResults ? (
              <>
                {characters.length > 0 && (
                  <section className="library-result-section">
                    <div className="library-subheading">
                      <h3>Personagens</h3>
                      <Link href="/personagens">Ver seção completa ↗</Link>
                    </div>
                    <div className="library-result-grid">
                      {characters.map((character, index) => (
                        <article className={`character-card ${["violet", "blue", "amber"][index % 3]}`} key={character.id}>
                          <Link className="catalog-card-link" href={`/personagens/${character.id}`}>
                            <div className="character-art"><span>{character.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>CHARACTER PROFILE</small></div>
                            <div className="character-card-body">
                              <span className="card-overline">{character.role || "Personagem"}</span>
                              <h3>{character.name}</h3>
                              <p>{character.description}</p>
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
                    <div className="library-subheading">
                      <h3>Universos</h3>
                      <Link href="/universos">Ver seção completa ↗</Link>
                    </div>
                    <div className="library-result-grid">
                      {universes.map((universe, index) => (
                        <article className={`universe-card ${["amber", "blue", "violet"][index % 3]}`} key={universe.id}>
                          <Link className="catalog-card-link" href={`/universos/${universe.id}`}>
                            <div className="universe-art"><div className="universe-orbit" /><span>{universe.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>WORLD ARCHIVE</small></div>
                            <div className="universe-card-body">
                              <span className="card-overline">{universe.genre || "Universo ficcional"}</span>
                              <h3>{universe.name}</h3>
                              <p>{universe.description}</p>
                              {universe.characters.length > 0 && <div className="tag-row">{universe.characters.map((character) => <span className="tag" key={character.id}>{character.name}</span>)}</div>}
                            </div>
                            <div className="card-foot"><span>CRIADO POR {universe.owner.name.toUpperCase()}</span><span>↗</span></div>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <div className="data-state">
                <strong>{query ? "Nenhuma criação pública encontrada." : "Ainda não há criações públicas."}</strong>
                <p>
                  {query
                    ? "Tente buscar por outro termo ou remova os filtros."
                    : "Quando alguém publicar um personagem ou universo, ele aparecerá aqui. Conteúdos privados e não listados permanecem fora da Biblioteca."}
                </p>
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

      <section className="content-width library-coming-soon">
        <span>✧</span>
        <div>
          <strong>Histórias e aventuras</strong>
          <p>A publicação de histórias ainda está em desenvolvimento. Quando essa área estiver pronta, as narrativas publicadas também aparecerão na Biblioteca.</p>
        </div>
        <span className="library-coming-label">EM DESENVOLVIMENTO</span>
      </section>
    </main>
  );
}
