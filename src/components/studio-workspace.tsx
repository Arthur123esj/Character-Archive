"use client";

import { useMemo, useState } from "react";

export type StudioSection = {
  title: string;
  value: string;
};

export type StudioItem = {
  id: string;
  kind: "CHARACTER" | "UNIVERSE";
  name: string;
  subtitle: string;
  creator: string;
  sections: StudioSection[];
};

type StudioWorkspaceProps = {
  items: StudioItem[];
  databaseReady: boolean;
};

type Filter = "ALL" | "CHARACTER" | "UNIVERSE";

export function StudioWorkspace({ items, databaseReady }: StudioWorkspaceProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");

    return items.filter((item) => {
      if (filter !== "ALL" && item.kind !== filter) return false;
      if (!normalizedQuery) return true;

      const searchableText = [
        item.name,
        item.subtitle,
        item.creator,
        ...item.sections.flatMap((section) => [section.title, section.value]),
      ].join(" ").toLocaleLowerCase("pt-BR");

      return searchableText.includes(normalizedQuery);
    });
  }, [items, query, filter]);

  const selectedItems = useMemo(
    () => items.filter((item) => selectedIds.includes(item.id)),
    [items, selectedIds],
  );

  const context = useMemo(() => {
    const lines = [
      "# CHARACTER ARCHIVE — CONTEXTO PARA CRIAÇÃO",
      "",
      "Use as informações abaixo como referência para desenvolver uma história. Preserve os fatos, características, limitações e regras descritas. Não invente detalhes como se fossem informações oficiais do arquivo.",
      "",
    ];

    if (selectedItems.length === 0) {
      lines.push("Nenhum personagem ou universo foi selecionado ainda.");
    } else {
      for (const item of selectedItems) {
        lines.push(`## ${item.kind === "CHARACTER" ? "PERSONAGEM" : "UNIVERSO"}: ${item.name}`);
        lines.push(`Criado por: ${item.creator}`);
        if (item.subtitle && item.subtitle !== (item.kind === "CHARACTER" ? "Personagem" : "Universo")) {
          lines.push(`Categoria: ${item.subtitle}`);
        }
        lines.push("");

        for (const section of item.sections) {
          lines.push(`### ${section.title}`);
          lines.push(section.value);
          lines.push("");
        }
      }
    }

    lines.push("---");
    lines.push("Créditos: respeite a autoria dos conteúdos e as condições de uso definidas por seus criadores.");
    return lines.join("\n").trim();
  }, [selectedItems]);

  function toggleItem(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id],
    );
    setFeedback("");
  }

  function clearSelection() {
    setSelectedIds([]);
    setFeedback("");
  }

  async function copyContext() {
    try {
      await navigator.clipboard.writeText(context);
      setFeedback("Contexto copiado. Agora você pode colá-lo na sua ferramenta de IA.");
    } catch {
      setFeedback("Não foi possível copiar automaticamente. Selecione o texto da prévia e copie manualmente.");
    }
  }

  function downloadContext() {
    const file = new Blob([context], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "character-archive-contexto.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setFeedback("Arquivo de contexto preparado para baixar.");
  }

  const characterCount = items.filter((item) => item.kind === "CHARACTER").length;
  const universeCount = items.filter((item) => item.kind === "UNIVERSE").length;

  return (
    <section className="content-width studio-workspace">
      <div className="studio-selection">
        <div className="listing-heading">
          <div><span className="section-kicker">ETAPA 01</span><h2>Escolha suas criações</h2></div>
          <span className="demo-tag">{items.length} DISPONÍVEIS</span>
        </div>
        <p className="workspace-intro">
          Pesquise pelo nome ou por detalhes e filtre por tipo. Somente personagens e universos
          publicados como públicos aparecem nesta lista.
        </p>

        <div className="studio-library-counts">
          <span><b>{characterCount}</b> personagens</span>
          <span><b>{universeCount}</b> universos</span>
        </div>

        <label className="studio-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pesquisar personagens ou universos..."
            aria-label="Pesquisar personagens ou universos"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpar pesquisa">×</button>}
        </label>

        <div className="studio-filter" role="group" aria-label="Filtrar por tipo">
          <button type="button" className={filter === "ALL" ? "active" : ""} aria-pressed={filter === "ALL"} onClick={() => setFilter("ALL")}>Todos</button>
          <button type="button" className={filter === "CHARACTER" ? "active" : ""} aria-pressed={filter === "CHARACTER"} onClick={() => setFilter("CHARACTER")}>Personagens</button>
          <button type="button" className={filter === "UNIVERSE" ? "active" : ""} aria-pressed={filter === "UNIVERSE"} onClick={() => setFilter("UNIVERSE")}>Universos</button>
        </div>

        <div className="studio-selection-list">
          {!databaseReady ? (
            <div className="data-state studio-empty"><strong>O banco de dados não está conectado.</strong><p>Configure DATABASE_URL para carregar suas criações e o catálogo público da comunidade.</p></div>
          ) : items.length === 0 ? (
            <div className="data-state studio-empty"><strong>Nenhuma criação disponível para seleção.</strong><p>Crie seus primeiros personagens e universos ou explore os conteúdos públicos da comunidade. Itens privados de outras pessoas não aparecem no Estúdio.</p></div>
          ) : filteredItems.length === 0 ? (
            <div className="data-state studio-empty"><strong>Nenhum resultado encontrado.</strong><p>Altere os termos da pesquisa ou escolha outro filtro.</p></div>
          ) : (
            filteredItems.map((item) => {
              const checked = selectedIds.includes(item.id);
              const isCharacter = item.kind === "CHARACTER";

              return (
                <label className={checked ? "selection-card is-selected" : "selection-card"} key={item.id}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    aria-label={`Selecionar ${isCharacter ? "personagem" : "universo"} ${item.name}`}
                  />
                  <span className={isCharacter ? "selection-icon violet" : "selection-icon amber"} aria-hidden="true">{isCharacter ? "✧" : "◈"}</span>
                  <span className="selection-copy">
                    <strong>{item.name}</strong>
                    <small>{isCharacter ? "Personagem" : "Universo"}{item.subtitle ? ` · ${item.subtitle}` : ""} · por {item.creator}</small>
                  </span>
                  <span className="selection-check" aria-hidden="true">✓</span>
                </label>
              );
            })
          )}
        </div>

        <div className="studio-selection-footer">
          <span>{selectedItems.length} {selectedItems.length === 1 ? "item selecionado" : "itens selecionados"}</span>
          <button type="button" onClick={clearSelection} disabled={selectedItems.length === 0}>Limpar seleção</button>
        </div>

        <div className="permission-note"><span>ⓘ</span><p>Suas próprias criações podem ser selecionadas mesmo quando privadas. De outras pessoas, somente conteúdos públicos aparecem; os créditos dos criadores são incluídos no contexto.</p></div>
      </div>

      <div className="studio-preview">
        <div className="preview-heading"><div><span className="status-dot" /> <strong>CONTEXTO GERADO</strong></div><span>MARKDOWN / TXT</span></div>
        <pre>{context}</pre>
        <div className="preview-meta"><span>{context.length.toLocaleString("pt-BR")} caracteres</span><span>{selectedItems.length} itens incluídos</span></div>
        <div className="preview-actions">
          <button className="button button-primary" type="button" onClick={copyContext} disabled={selectedItems.length === 0}>▣ Copiar contexto</button>
          <button className="button button-outline" type="button" onClick={downloadContext} disabled={selectedItems.length === 0}>↓ Baixar .md</button>
        </div>
        <p className="copy-help" role="status">{feedback || (selectedItems.length ? "A prévia é atualizada automaticamente conforme sua seleção." : "Selecione um ou mais itens para montar o contexto.")}</p>
      </div>
    </section>
  );
}
