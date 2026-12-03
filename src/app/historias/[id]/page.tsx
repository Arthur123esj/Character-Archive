import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteStoryAction } from "@/lib/actions/stories";
import { DeleteContentForm } from "@/components/delete-content-form";

export const metadata: Metadata = { title: "História" };
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function StoryDetailPage({ params }: Props) {
  const { id } = await params;
  if (!process.env.DATABASE_URL) notFound();

  const user = await getCurrentUser();
  const story = await prisma.story.findUnique({
    where: { id },
    include: { owner: { select: { id: true, name: true } } },
  });

  if (!story) notFound();
  const isOwner = user?.id === story.ownerId;
  if (!isOwner && story.visibility === "PRIVATE") notFound();

  return (
    <main className="inner-page story-detail-page">
      <section className="content-width detail-hero story-detail-hero">
        <Link className="back-link" href="/historias">← Voltar às histórias</Link>
        <span className="section-kicker">ARQUIVO DE NARRATIVAS</span>
        <h1>{story.title}</h1>
        {story.category && <p className="detail-subtitle">{story.category}</p>}
        {story.summary && <p className="story-detail-summary">{story.summary}</p>}
        <div className="detail-meta">
          <span>Por {story.owner.name}</span>
          <span>{story.visibility === "PUBLIC" ? "Pública" : story.visibility === "UNLISTED" ? "Não listada" : "Privada"}</span>
          <span>Atualizada em {story.updatedAt.toLocaleDateString("pt-BR")}</span>
        </div>
      </section>

      <section className="content-width story-detail-content">
        <article className="story-detail-text">{story.content}</article>
        {story.externalUrl && (
          <a className="story-external-link" href={story.externalUrl} target="_blank" rel="noopener noreferrer">
            Abrir link externo ↗
          </a>
        )}
        {isOwner && (
          <div className="story-owner-actions">
            <span className="section-kicker">GERENCIAR SUA HISTÓRIA</span>
            <DeleteContentForm
              id={story.id}
              label="Excluir história"
              confirmation={`Tem certeza de que deseja excluir “${story.title}”? Essa ação não pode ser desfeita.`}
              action={deleteStoryAction}
            />
          </div>
        )}
      </section>
    </main>
  );
}
