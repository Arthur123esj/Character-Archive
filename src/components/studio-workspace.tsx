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
  const [draftSelectedIds, setDraftSelectedIds] = useState<string[]>([]);
  const [confirmedIds, setConfirmedIds] = useState<string[]>([]);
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

  const draftItems = useMemo(
    () => items.filter((item) => draftSelectedIds.includes(item.id)),
    [items, draftSelectedIds],
  );

  const confirmedItems = useMemo(
    () => items.filter((item) => confirmedIds.includes(item.id)),
    [items, confirmedIds],
  );

  const context = useMemo(() => {
    const lines = [
      "# CHARACTER ARCHIVE — CONTEXTO PARA CRIAÇÃO",
      "",
      "Use as informações abaixo como referência para desenvolver uma história. Preserve os fatos, características, limitações e regras descritas. Não invente detalhes como se fossem informações oficiais do arquivo.",
      "",
    ];

    if (confirmedItems.length === 0) {
      lines.push("Nenhum personagem ou universo foi confirmado ainda.");
    } else {
      for (const item of confirmedItems) {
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
  }, [confirmedItems]);

  function toggleItem(id: string) {
    setDraftSelectedIds((current) =>
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id],
    );
    setFeedback("");
  }

  function completeSelection() {
    setConfirmedIds([...draftSelectedIds]);
    setFeedback(
      draftItems.length === 0
        ? "Seleção concluída. A caixa de texto foi limpa."
        : `${draftItems.length} ${draftItems.length === 1 ? "item foi confirmado" : "itens foram confirmados"} e enviados para a caixa de texto.`,
    );
  }

  function clearSelection() {
    setDraftSelectedIds([]);
    setFeedback("Seleção limpa. Clique em Concluído para atualizar a caixa de texto.");
  }

  async function copyContext() {
    if (confirmedItems.length === 0) return;
    try {
      await navigator.clipboard.writeText(context);
      setFeedback("Contexto copiado. Agora você pode colá-lo na sua ferramenta de IA.");
    } catch {
      setFeedback("Não foi possível copiar automaticamente. Selecione o texto da caixa e copie manualmente.");
    }
  }

  function downloadContext() {
    if (confirmedItems.length === 0) return;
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
  const selectionChanged =
    draftSelectedIds.length !== confirmedIds.length ||
    draftSelectedIds.some((id) => !confirmedIds.includes(id));

  return (
    <section className="content-width studio-workspace">
      <div className="studio-selection">
        <div className="listing-heading">
          <div><span className="section-kicker">ETAPA 01</span><h2>Escolha suas criações</h2></div>
          <span className="demo-tag">{items.length} DISPONÍVEIS</span>
        </div>
        <p className="workspace-intro">
          Pesquise pelo nome ou por detalhes e filtre por tipo. Suas próprias criações também aparecem
          aqui; de outras pessoas, somente conteúdos públicos são exibidos.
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
              const checked = draftSelectedIds.includes(item.id);
              const isCharacter = item.kind === "CHARACTER";

              return (
                <label
                  className={checked ? "selection-card is-selected" : "selection-card"}
                  key={item.id}
                >
                  <input
                    className="studio-select-checkbox"
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => {
                      const isChecked = event.currentTarget.checked;
                      setDraftSelectedIds((current) => {
                        if (isChecked) {
                          return current.includes(item.id) ? current : [...current, item.id];
                        }
                        return current.filter((itemId) => itemId !== item.id);
                      });
                      setFeedback("");
                    }}
                    aria-label={`Selecionar ${isCharacter ? "personagem" : "universo"} ${item.name}`}
                  />
                  <span className={isCharacter ? "selection-icon violet" : "selection-icon amber"} aria-hidden="true">{isCharacter ? "✧" : "◈"}</span>
                  <span className="selection-copy">
                    <strong>{item.name}</strong>
                    <small>{isCharacter ? "Personagem" : "Universo"}{item.subtitle ? ` · ${item.subtitle}` : ""} · por {item.creator}</small>
                  </span>
                  <span className="selection-check" aria-hidden="true">{checked ? "✓" : ""}</span>
                </label>
              );
            })
          )}
        </div>

        <div className="studio-selection-footer">
          <span>{draftItems.length} {draftItems.length === 1 ? "item marcado" : "itens marcados"}</span>
          <button type="button" onClick={clearSelection} disabled={draftSelectedIds.length === 0}>Limpar seleção</button>
        </div>
        <button
          className="button button-primary studio-complete-button"
          type="button"
          disabled={draftSelectedIds.length === 0 && confirmedIds.length === 0}
          onClick={completeSelection}
        >
          Concluído — enviar para a caixa de texto
        </button>

        <div className="permission-note"><span>ⓘ</span><p>Suas próprias criações podem ser selecionadas mesmo quando privadas. De outras pessoas, somente conteúdos públicos aparecem; os créditos dos criadores são incluídos no contexto.</p></div>
      </div>

      <div className="studio-preview">
        <div className="preview-heading"><div><span className="status-dot" /> <strong>CONTEXTO CONFIRMADO</strong></div><span>MARKDOWN / TXT</span></div>
        <textarea
          className="studio-context-textarea"
          aria-label="Texto do contexto confirmado"
          readOnly
          value={context}
          onFocus={(event) => event.currentTarget.select()}
        />
        <div className="preview-meta"><span>{context.length.toLocaleString("pt-BR")} caracteres</span><span>{confirmedItems.length} itens incluídos</span></div>
        <div className="preview-actions">
          <button className="button button-primary" type="button" onClick={copyContext} disabled={confirmedItems.length === 0}>▣ Copiar contexto</button>
          <button className="button button-outline" type="button" onClick={downloadContext} disabled={confirmedItems.length === 0}>↓ Baixar .md</button>
        </div>
        <p className="copy-help" role="status">{feedback || (confirmedItems.length ? "Seleção confirmada. O contexto está pronto para copiar." : "Marque suas criações e clique em Concluído para preencher esta caixa.")}</p>
      </div>
    </section>
  );
}
