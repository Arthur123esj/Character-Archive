import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Histórias" };
export const dynamic = "force-dynamic";

const visibilityLabel: Record<string, string> = {
  PRIVATE: "Privada",
  UNLISTED: "Não listada",
  PUBLIC: "Pública",
};

export default async function StoriesPage() {
  const user = await getCurrentUser();
  const hasDatabase = Boolean(process.env.DATABASE_URL);
  const stories = hasDatabase
    ? await prisma.story.findMany({
        where: user
          ? { OR: [{ ownerId: user.id }, { visibility: "PUBLIC" }] }
          : { visibility: "PUBLIC" },
        include: { owner: { select: { name: true } } },
        orderBy: { updatedAt: "desc" },
      })
    : [];

  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">03 — BIBLIOTECA DE NARRATIVAS</span>
        <h1>Histórias que <em>conectam.</em></h1>
        <p>Publique textos originais, organize suas narrativas e compartilhe links de conversas externas relacionadas aos seus personagens e universos.</p>
        <div className="page-actions">
          <Link className="button button-primary" href="/historias/novo">＋ Nova história</Link>
          <span className="page-note">Você controla a visibilidade e pode apagar suas próprias histórias.</span>
        </div>
      </section>
      <section className="content-width listing-section">
        <div className="listing-heading">
          <div><span className="section-kicker">ARQUIVO DE HISTÓRIAS</span><h2>{user ? "Suas histórias e narrativas públicas" : "Histórias públicas"}</h2></div>
          <span className="demo-tag">{stories.length} {stories.length === 1 ? "HISTÓRIA" : "HISTÓRIAS"}</span>
        </div>
        {!hasDatabase ? (
          <div className="data-state"><strong>O arquivo ainda não está conectado ao banco de dados.</strong><p>Configure DATABASE_URL para carregar e salvar histórias.</p></div>
        ) : stories.length === 0 ? (
          <div className="data-state"><strong>Ainda não há histórias por aqui.</strong><p>Crie sua primeira narrativa ou volte depois para descobrir histórias públicas da comunidade.</p></div>
        ) : (
          <div className="story-list">
            {stories.map((story, index) => (
              <Link className="story-row story-row-link" href={`/historias/${story.id}`} key={story.id}>
                <span className="story-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="story-row-main">
                  <span className="card-overline">{story.category || "Narrativa"}</span>
                  <h3>{story.title}</h3>
                  {story.summary && <p>{story.summary}</p>}
                  <span className="story-kind">POR {story.owner.name.toUpperCase()} · {visibilityLabel[story.visibility]}</span>
                </div>
                <span className="story-arrow">↗</span>
              </Link>
            ))}
          </div>
        )}
        <div className="external-note"><span className="external-icon">↗</span><div><strong>Conversas compartilhadas</strong><p>Você pode adicionar um link externo à sua história para abrir uma aventura hospedada no serviço original.</p></div></div>
      </section>
    </main>
  );
}
