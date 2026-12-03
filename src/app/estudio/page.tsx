import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StudioWorkspace, type StudioItem } from "@/components/studio-workspace";

export const metadata: Metadata = { title: "Estúdio" };
export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const hasDatabase = Boolean(process.env.DATABASE_URL);
  const user = await getCurrentUser();
  const visibleToUser = user
    ? { OR: [{ visibility: "PUBLIC" as const }, { ownerId: user.id }] }
    : { visibility: "PUBLIC" as const };

  let items: StudioItem[] = [];

  if (hasDatabase) {
    const [characters, universes] = await Promise.all([
      prisma.character.findMany({
        where: visibleToUser,
        select: {
          id: true,
          name: true,
          role: true,
          age: true,
          species: true,
          description: true,
          appearance: true,
          personality: true,
          abilities: true,
          backstory: true,
          owner: { select: { name: true } },
          universes: {
            where: user
              ? { OR: [{ visibility: "PUBLIC" as const }, { ownerId: user.id }] }
              : { visibility: "PUBLIC" as const },
            select: { name: true },
            orderBy: { name: "asc" },
          },
        },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.universe.findMany({
        where: visibleToUser,
        select: {
          id: true,
          name: true,
          genre: true,
          description: true,
          setting: true,
          geography: true,
          cultures: true,
          factions: true,
          rules: true,
          timeline: true,
          owner: { select: { name: true } },
        },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    const characterItems: StudioItem[] = characters.map((character) => {
      const identity = [
        character.role ? `Função: ${character.role}` : null,
        character.age ? `Idade: ${character.age}` : null,
        character.species ? `Espécie ou origem: ${character.species}` : null,
      ].filter(Boolean).join("\n");

      return {
        id: `character:${character.id}`,
        kind: "CHARACTER",
        name: character.name,
        subtitle: character.role || "Personagem",
        creator: character.owner.name,
        sections: [
          { title: "Identidade", value: identity },
          { title: "Descrição", value: character.description },
          { title: "Aparência", value: character.appearance ?? "" },
          { title: "Personalidade", value: character.personality ?? "" },
          { title: "Habilidades e poderes", value: character.abilities ?? "" },
          { title: "História e passado", value: character.backstory ?? "" },
          { title: "Universos públicos relacionados", value: character.universes.map((universe) => universe.name).join(", ") },
        ].filter((section) => section.value.trim().length > 0),
      };
    });

    const universeItems: StudioItem[] = universes.map((universe) => ({
      id: `universe:${universe.id}`,
      kind: "UNIVERSE",
      name: universe.name,
      subtitle: universe.genre || "Universo",
      creator: universe.owner.name,
      sections: [
        { title: "Conceito", value: universe.description },
        { title: "Ambientação", value: universe.setting ?? "" },
        { title: "Geografia e localizações", value: universe.geography ?? "" },
        { title: "Povos e culturas", value: universe.cultures ?? "" },
        { title: "Facções e organizações", value: universe.factions ?? "" },
        { title: "Regras e sistemas", value: universe.rules ?? "" },
        { title: "Cronologia e acontecimentos", value: universe.timeline ?? "" },
      ].filter((section) => section.value.trim().length > 0),
    }));

    items = [...universeItems, ...characterItems];
  }

  return (
    <main className="inner-page studio-page">
      <section className="page-hero content-width">
        <span className="section-kicker">04 — FERRAMENTA DE CRIAÇÃO</span>
        <h1>Prepare o contexto.<br /><em>Crie do seu jeito.</em></h1>
        <p>Pesquise suas próprias criações e conteúdos públicos da comunidade. Selecione personagens e universos para preparar um contexto organizado e levar à ferramenta de IA da sua preferência.</p>
        <div className="studio-notice"><span>✦</span><div><strong>Sem IA integrada.</strong><p>O Character Archive não gera respostas nem cobra tokens. Você usa sua própria ferramenta de IA.</p></div></div>
      </section>

      <StudioWorkspace items={items} databaseReady={hasDatabase} />
    </main>
  );
}
