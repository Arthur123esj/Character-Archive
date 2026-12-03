import type { Metadata } from "next";
import Link from "next/link";
import { CharacterForm } from "@/components/character-form";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Novo personagem" };
export const dynamic = "force-dynamic";

export default async function NewCharacterPage() {
  const user = await requireUser();
  const universes = await prisma.universe.findMany({
    where: { ownerId: user.id },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <main className="inner-page">
      <section className="page-hero content-width editor-hero">
        <span className="section-kicker">ARQUIVO DE PERSONAGENS / NOVA FICHA</span>
        <h1>Dê vida a um <em>personagem.</em></h1>
        <p>Preencha o que já sabe. Os detalhes podem ser expandidos depois, conforme sua criação evolui.</p>
      </section>
      <section className="content-width editor-page-content">
        <div className="editor-topline"><Link className="back-link" href="/personagens">← Voltar aos personagens</Link><span>RASCUNHO SERÁ SALVO AO ENVIAR</span></div>
        <CharacterForm universes={universes} />
      </section>
    </main>
  );
}
