import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Personagens" };
export const dynamic = "force-dynamic";

const visibilityLabel: Record<string, string> = {
  PRIVATE: "Privado",
  UNLISTED: "Não listado",
  PUBLIC: "Público",
};

export default async function CharactersPage() {
  const user = await getCurrentUser();
  const hasDatabase = Boolean(process.env.DATABASE_URL);
  const characters = hasDatabase
    ? await prisma.character.findMany({
        where: user
          ? { OR: [{ ownerId: user.id }, { visibility: "PUBLIC" }] }
          : { visibility: "PUBLIC" },
        include: {
          owner: { select: { name: true } },
          universes: {
            where: user
              ? { OR: [{ visibility: "PUBLIC" }, { ownerId: user.id }] }
              : { visibility: "PUBLIC" },
            select: { id: true, name: true },
          },
        },
        orderBy: { updatedAt: "desc" },
      })
    : [];

  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">01 — ARQUIVO DE PERSONAGENS</span>
        <h1>Personagens com <em>identidade.</em></h1>
        <p>Crie fichas detalhadas, organize habilidades e relações, e acompanhe a história de cada personagem em um só lugar.</p>
        <div className="page-actions"><Link className="button button-primary" href="/personagens/novo">＋ Novo personagem</Link><span className="page-note">As fichas pertencem a quem as criou e respeitam as configurações de visibilidade.</span></div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading"><div><span className="section-kicker">CATÁLOGO DE PERSONAGENS</span><h2>{user ? "Suas criações e o catálogo público" : "Personagens públicos"}</h2></div><span className="demo-tag">{characters.length} {characters.length === 1 ? "FICHA" : "FICHAS"}</span></div>
        {!hasDatabase ? (
          <div className="data-state"><strong>O arquivo ainda não está conectado ao banco de dados.</strong><p>Configure as variáveis DATABASE_URL e DIRECT_URL no arquivo .env para carregar e salvar personagens.</p></div>
        ) : characters.length === 0 ? (
          <div className="data-state"><strong>Ainda não há personagens por aqui.</strong><p>Quando você criar personagens ou a comunidade publicar novas fichas, elas aparecerão aqui.</p></div>
        ) : (
          <div className="character-grid">
            {characters.map((character, index) => (
              <article className={`character-card ${["violet", "blue", "amber"][index % 3]}`} key={character.id}>
                <Link className="catalog-card-link" href={`/personagens/${character.id}`}>
                  <div className="character-art"><span>{character.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}</span><small>CHARACTER PROFILE</small></div>
                  <div className="character-card-body"><span className="card-overline">{character.role || "Personagem"}</span><h3>{character.name}</h3><p>{character.description}</p><div className="tag-row">{character.universes.slice(0, 2).map((universe) => <span className="tag" key={universe.id}>{universe.name}</span>)}<span className="tag">{visibilityLabel[character.visibility]}</span></div></div>
                  <div className="card-foot"><span>CRIADO POR {character.owner.name.toUpperCase()}</span><span>↗</span></div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
