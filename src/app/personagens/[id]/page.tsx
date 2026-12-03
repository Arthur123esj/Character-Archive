import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteCharacterAction } from "@/lib/actions/characters";
import { DeleteContentForm } from "@/components/delete-content-form";

export const metadata: Metadata = { title: "Ficha de personagem" };
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

function DetailField({ title, value }: { title: string; value: string | null }) {
  if (!value) return null;
  return <section className="detail-field"><h3>{title}</h3><p>{value}</p></section>;
}

export default async function CharacterDetailPage({ params }: Props) {
  const { id } = await params;
  if (!process.env.DATABASE_URL) notFound();

  const user = await getCurrentUser();
  const character = await prisma.character.findUnique({
    where: { id },
    include: {
      owner: { select: { id: true, name: true } },
      universes: {
        where: user
          ? { OR: [{ visibility: "PUBLIC" }, { ownerId: user.id }] }
          : { visibility: "PUBLIC" },
        select: { id: true, name: true },
      },
    },
  });

  if (!character) notFound();
  const isOwner = user?.id === character.ownerId;
  if (!isOwner && character.visibility === "PRIVATE") notFound();

  return (
    <main className="inner-page">
      <section className="content-width detail-hero">
        <Link className="back-link" href="/personagens">← Voltar aos personagens</Link>
        <span className="section-kicker">FICHA DE PERSONAGEM</span>
        <h1>{character.name}</h1>
        {character.role && <p className="detail-subtitle">{character.role}</p>}
        <div className="detail-meta"><span>Por {character.owner.name}</span><span>{character.visibility === "PUBLIC" ? "Público" : character.visibility === "UNLISTED" ? "Não listado" : "Privado"}</span><span>Atualizado em {character.updatedAt.toLocaleDateString("pt-BR")}</span></div>
      </section>
      <section className="content-width detail-layout">
        <div className="detail-main">
          <DetailField title="Sobre o personagem" value={character.description} />
          <DetailField title="Aparência" value={character.appearance} />
          <DetailField title="Personalidade" value={character.personality} />
          <DetailField title="Habilidades e poderes" value={character.abilities} />
          <DetailField title="História e passado" value={character.backstory} />
        </div>
        <aside className="detail-sidebar">
          <span className="section-kicker">DADOS DO PERSONAGEM</span>
          <div className="detail-stat"><small>IDADE</small><strong>{character.age || "Não informada"}</strong></div>
          <div className="detail-stat"><small>ESPÉCIE / ORIGEM</small><strong>{character.species || "Não informada"}</strong></div>
          <div className="detail-stat"><small>FUNÇÃO</small><strong>{character.role || "Não informada"}</strong></div>
          <div className="detail-stat"><small>UNIVERSOS</small>{character.universes.length ? character.universes.map((universe) => <Link href={`/universos/${universe.id}`} key={universe.id}>{universe.name} ↗</Link>) : <strong>Independente</strong>}</div>
          {isOwner && <DeleteContentForm id={character.id} label="Excluir personagem" confirmation={`Tem certeza de que deseja excluir “${character.name}”? Essa ação não pode ser desfeita.`} action={deleteCharacterAction} />}
        </aside>
      </section>
    </main>
  );
}
