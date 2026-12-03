import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StudioWorkspace, type StudioItem } from "@/components/studio-workspace";

export const metadata: Metadata = { title: "Estúdio" };
export const dynamic = "force-dynamic";

type SearchValue = string | string[] | undefined;
type PageProps = {
  searchParams: Promise<{
    q?: string;
    tipo?: string;
    selected?: SearchValue;
    confirmed?: SearchValue;
    intent?: string;
  }>;
};

function asStringList(value: SearchValue): string[] {
  const values = Array.isArray(value) ? value : value ? [value] : [];
  return [...new Set(values.map((item) => item.trim()).filter(Boolean))];
}

export default async function StudioPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const hasDatabase = Boolean(process.env.DATABASE_URL);
  const user = await getCurrentUser();

  const query = (params.q ?? "").trim().slice(0, 100);
  const filter =
    params.tipo === "CHARACTER" || params.tipo === "UNIVERSE"
      ? params.tipo
      : "ALL";

  const submittedSelectedIds = asStringList(params.selected);
  const selectedIds = params.intent === "clear" ? [] : submittedSelectedIds;
  const confirmedIds =
    params.intent === "confirm"
      ? selectedIds
      : asStringList(params.confirmed);

  const visibleToUser = user
    ? { OR: [{ visibility: "PUBLIC" as const }, { ownerId: user.id }] }
    : { visibility: "PUBLIC" as const };

  let allItems: StudioItem[] = [];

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
          { title: "Universos relacionados", value: character.universes.map((universe) => universe.name).join(", ") },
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

    allItems = [...universeItems, ...characterItems];
  }

  const normalizedQuery = query.toLocaleLowerCase("pt-BR");
  const visibleItems = allItems.filter((item) => {
    if (filter !== "ALL" && item.kind !== filter) return false;
    if (!normalizedQuery) return true;

    const searchable = [
      item.name,
      item.subtitle,
      item.creator,
      ...item.sections.flatMap((section) => [section.title, section.value]),
    ].join(" ").toLocaleLowerCase("pt-BR");

    return searchable.includes(normalizedQuery);
  });

  const visibleIds = new Set(visibleItems.map((item) => item.id));
  const hiddenSelectedIds = selectedIds.filter((id) => !visibleIds.has(id));
  const selectedCount = allItems.filter((item) => selectedIds.includes(item.id)).length;
  const confirmedItems = allItems.filter((item) => confirmedIds.includes(item.id));

  const contextLines = [
    "# CHARACTER ARCHIVE — CONTEXTO PARA CRIAÇÃO",
    "",
    "Use as informações abaixo como referência para desenvolver uma história. Preserve os fatos, características, limitações e regras descritas. Não invente detalhes como se fossem informações oficiais do arquivo.",
    "",
  ];

  if (confirmedItems.length === 0) {
    contextLines.push("Nenhum personagem ou universo foi confirmado ainda.");
  } else {
    for (const item of confirmedItems) {
      contextLines.push(`## ${item.kind === "CHARACTER" ? "PERSONAGEM" : "UNIVERSO"}: ${item.name}`);
      contextLines.push(`Criado por: ${item.creator}`);
      if (item.subtitle && item.subtitle !== (item.kind === "CHARACTER" ? "Personagem" : "Universo")) {
        contextLines.push(`Categoria: ${item.subtitle}`);
      }
      contextLines.push("");
      for (const section of item.sections) {
        contextLines.push(`### ${section.title}`);
        contextLines.push(section.value);
        contextLines.push("");
      }
    }
  }

  contextLines.push("---");
  contextLines.push("Créditos: respeite a autoria dos conteúdos e as condições de uso definidas por seus criadores.");
  const context = contextLines.join("\n").trim();

  const feedback =
    params.intent === "confirm"
      ? confirmedItems.length
        ? `${confirmedItems.length} ${confirmedItems.length === 1 ? "item confirmado" : "itens confirmados"}. O contexto foi atualizado na caixa ao lado.`
        : "Seleção concluída. A caixa de contexto foi limpa."
      : params.intent === "clear"
        ? "Seleção limpa. O contexto confirmado anterior foi mantido."
        : params.intent === "filter"
          ? "Filtro aplicado. Marque as criações e clique em Concluído."
          : "";

  return (
    <main className="inner-page studio-page">
      <section className="page-hero content-width">
        <span className="section-kicker">04 — FERRAMENTA DE CRIAÇÃO</span>
        <h1>Prepare o contexto.<br /><em>Crie do seu jeito.</em></h1>
        <p>Pesquise suas próprias criações e conteúdos públicos da comunidade. Selecione personagens e universos para preparar um contexto organizado e levar à ferramenta de IA da sua preferência.</p>
        <div className="studio-notice"><span>✦</span><div><strong>Sem IA integrada.</strong><p>O Character Archive não gera respostas nem cobra tokens. Você usa sua própria ferramenta de IA.</p></div></div>
      </section>

      <StudioWorkspace
        items={visibleItems}
        totalItems={allItems.length}
        characterCount={allItems.filter((item) => item.kind === "CHARACTER").length}
        universeCount={allItems.filter((item) => item.kind === "UNIVERSE").length}
        databaseReady={hasDatabase}
        query={query}
        filter={filter}
        selectedIds={selectedIds}
        hiddenSelectedIds={hiddenSelectedIds}
        confirmedIds={confirmedIds}
        confirmedItemsCount={confirmedItems.length}
        context={context}
        feedback={feedback}
      />
    </main>
  );
}
