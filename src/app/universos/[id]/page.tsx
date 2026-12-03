import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteUniverseAction } from "@/lib/actions/universes";
import { DeleteContentForm } from "@/components/delete-content-form";

export const metadata: Metadata = { title: "Universo" };
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

function DetailField({ title, value }: { title: string; value: string | null }) {
  if (!value) return null;
  return <section className="detail-field"><h3>{title}</h3><p>{value}</p></section>;
}

export default async function UniverseDetailPage({ params }: Props) {
  const { id } = await params;
  if (!process.env.DATABASE_URL) notFound();

  const user = await getCurrentUser();
  const universe = await prisma.universe.findUnique({
    where: { id },
    include: {
      owner: { select: { id: true, name: true } },
      characters: {
        include: { owner: { select: { name: true } } },
        orderBy: { name: "asc" },
      },
    },
  });

  if (!universe) notFound();
  const isOwner = user?.id === universe.ownerId;
  if (!isOwner && universe.visibility === "PRIVATE") notFound();
  const visibleCharacters = universe.characters.filter((character) => character.visibility === "PUBLIC" || character.ownerId === user?.id);

  return (
    <main className="inner-page">
      <section className="content-width detail-hero universe-detail-hero">
        <Link className="back-link" href="/universos">← Voltar aos universos</Link>
        <span className="section-kicker">ARQUIVO DE UNIVERSO</span>
        <h1>{universe.name}</h1>
        {universe.genre && <p className="detail-subtitle">{universe.genre}</p>}
        <div className="detail-meta"><span>Por {universe.owner.name}</span><span>{universe.visibility === "PUBLIC" ? "Público" : universe.visibility === "UNLISTED" ? "Não listado" : "Privado"}</span><span>{visibleCharacters.length} personagens visíveis</span></div>
      </section>
      <section className="content-width detail-layout">
        <div className="detail-main">
          <DetailField title="Conceito do universo" value={universe.description} />
          <DetailField title="Ambientação" value={universe.setting} />
          <DetailField title="Geografia e localizações" value={universe.geography} />
          <DetailField title="Povos e culturas" value={universe.cultures} />
          <DetailField title="Facções e organizações" value={universe.factions} />
          <DetailField title="Regras e sistemas" value={universe.rules} />
          <DetailField title="Cronologia e acontecimentos" value={universe.timeline} />
          <section className="detail-field">
            <h3>Personagens vinculados</h3>
            {visibleCharacters.length ? <div className="linked-character-list">{visibleCharacters.map((character) => <Link href={`/personagens/${character.id}`} key={character.id}><span>♙</span><strong>{character.name}</strong><b>↗</b></Link>)}</div> : <p>Nenhum personagem público ou seu está vinculado a este universo ainda.</p>}
          </section>
        </div>
        <aside className="detail-sidebar">
          <span className="section-kicker">DADOS DO UNIVERSO</span>
          <div className="detail-stat"><small>GÊNERO</small><strong>{universe.genre || "Não informado"}</strong></div>
          <div className="detail-stat"><small>CRIADOR</small><strong>{universe.owner.name}</strong></div>
          <div className="detail-stat"><small>PERSONAGENS VINCULADOS</small><strong>{visibleCharacters.length}</strong></div>
          <Link className="button button-primary sidebar-action" href="/personagens/novo">＋ Criar personagem</Link>
          {isOwner && <DeleteContentForm id={universe.id} label="Excluir universo" confirmation={`Tem certeza de que deseja excluir “${universe.name}”? Os personagens vinculados continuarão existindo, mas perderão o vínculo com este universo. Essa ação não pode ser desfeita.`} action={deleteUniverseAction} />}
        </aside>
      </section>
    </main>
  );
}
