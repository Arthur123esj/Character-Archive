import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Universos" };
export const dynamic = "force-dynamic";

const visibilityLabel: Record<string, string> = {
  PRIVATE: "Privado",
  UNLISTED: "Não listado",
  PUBLIC: "Público",
};

export default async function UniversesPage() {
  const user = await getCurrentUser();
  const hasDatabase = Boolean(process.env.DATABASE_URL);
  const universes = hasDatabase
    ? await prisma.universe.findMany({
        where: user
          ? { OR: [{ ownerId: user.id }, { visibility: "PUBLIC" }] }
          : { visibility: "PUBLIC" },
        include: {
          owner: { select: { name: true } },
          _count: { select: { characters: true } },
        },
        orderBy: { updatedAt: "desc" },
      })
    : [];

  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">02 — CONSTRUÇÃO DE MUNDOS</span>
        <h1>Universos sem <em>limites.</em></h1>
        <p>Desenvolva mundos completos: geografia, povos, culturas, facções, acontecimentos, sistemas de magia e as regras que mantêm tudo conectado.</p>
        <div className="page-actions"><Link className="button button-primary" href="/universos/novo">＋ Novo universo</Link><span className="page-note">Cada universo pode reunir personagens e registrar as regras do seu mundo.</span></div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">ARQUIVO DE MUNDOS</span><h2>{user ? "Seus universos e o catálogo público" : "Universos públicos"}</h2></div><span className="demo-tag">{universes.length} {universes.length === 1 ? "UNIVERSO" : "UNIVERSOS"}</span></div>
        {!hasDatabase ? (
          <div className="data-state"><strong>O arquivo ainda não está conectado ao banco de dados.</strong><p>Configure DATABASE_URL e DIRECT_URL no arquivo .env para começar a salvar universos.</p></div>
        ) : universes.length === 0 ? (
          <div className="data-state"><strong>Ainda não há universos por aqui.</strong><p>Comece criando um mundo. Você poderá adicionar personagens e desenvolver seus detalhes depois.</p><Link href="/universos/novo" className="button button-primary">＋ Criar universo</Link></div>
        ) : (
          <div className="universe-grid">
            {universes.map((world, index) => (
              <article className={`universe-card ${["amber", "blue", "violet"][index % 3]}`} key={world.id}>
                <Link className="catalog-card-link" href={`/universos/${world.id}`}>
                  <div className="universe-art"><div className="universe-orbit" /><span>{world.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>WORLD ARCHIVE</small></div>
                  <div className="universe-card-body"><span className="card-overline">{world.genre || "Universo ficcional"}</span><h3>{world.name}</h3><p>{world.description}</p><div className="tag-row"><span className="tag">{world._count.characters} personagens vinculados</span><span className="tag">{visibilityLabel[world.visibility]}</span></div></div>
                  <div className="card-foot"><span>CRIADO POR {world.owner.name.toUpperCase()}</span><span>↗</span></div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
