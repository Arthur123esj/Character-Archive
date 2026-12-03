import { CopyContextButton } from "@/components/copy-context-button";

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

type Filter = "ALL" | "CHARACTER" | "UNIVERSE";

type Props = {
  items: StudioItem[];
  totalItems: number;
  characterCount: number;
  universeCount: number;
  databaseReady: boolean;
  query: string;
  filter: Filter;
  selectedIds: string[];
  hiddenSelectedIds: string[];
  confirmedIds: string[];
  confirmedItemsCount: number;
  context: string;
  feedback: string;
};

export function StudioWorkspace({
  items,
  totalItems,
  characterCount,
  universeCount,
  databaseReady,
  query,
  filter,
  selectedIds,
  hiddenSelectedIds,
  confirmedIds,
  confirmedItemsCount,
  context,
  feedback,
}: Props) {
  return (
    <section className="content-width studio-workspace">
      <div className="studio-selection">
        <div className="listing-heading">
          <div><span className="section-kicker">ETAPA 01</span><h2>Escolha suas criações</h2></div>
          <span className="demo-tag">{totalItems} DISPONÍVEIS</span>
        </div>
        <p className="workspace-intro">
          Pesquise pelo nome ou por detalhes e filtre por tipo. Suas próprias criações também aparecem
          aqui; de outras pessoas, somente conteúdos públicos são exibidos.
        </p>

        <div className="studio-library-counts">
          <span><b>{characterCount}</b> personagens</span>
          <span><b>{universeCount}</b> universos</span>
        </div>

        <form className="studio-selection-form" action="/estudio" method="get">
          <div className="studio-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              name="q"
              defaultValue={query}
              maxLength={100}
              placeholder="Pesquisar personagens ou universos..."
              aria-label="Pesquisar personagens ou universos"
            />
          </div>

          <label className="studio-filter-select">
            <span>Filtrar por tipo</span>
            <select name="tipo" defaultValue={filter} aria-label="Filtrar por tipo de criação">
              <option value="ALL">Todos</option>
              <option value="CHARACTER">Somente personagens</option>
              <option value="UNIVERSE">Somente universos</option>
            </select>
          </label>

          {confirmedIds.map((id) => <input key={`confirmed:${id}`} type="hidden" name="confirmed" value={id} />)}
          {hiddenSelectedIds.map((id) => <input key={`selected-hidden:${id}`} type="hidden" name="selected" value={id} />)}

          <div className="studio-filter-actions">
            <button className="button button-outline button-small" type="submit" name="intent" value="filter">
              Aplicar pesquisa e filtro
            </button>
          </div>

          <div className="studio-selection-list">
            {!databaseReady ? (
              <div className="data-state studio-empty"><strong>O banco de dados não está conectado.</strong><p>Configure DATABASE_URL para carregar suas criações e o catálogo público da comunidade.</p></div>
            ) : totalItems === 0 ? (
              <div className="data-state studio-empty"><strong>Nenhuma criação disponível para seleção.</strong><p>Crie seus primeiros personagens e universos ou explore os conteúdos públicos da comunidade. Itens privados de outras pessoas não aparecem no Estúdio.</p></div>
            ) : items.length === 0 ? (
              <div className="data-state studio-empty"><strong>Nenhum resultado encontrado.</strong><p>Altere a pesquisa ou o filtro e clique em Aplicar pesquisa e filtro.</p></div>
            ) : (
              items.map((item) => {
                const isCharacter = item.kind === "CHARACTER";
                return (
                  <label className="selection-card" key={item.id}>
                    <input
                      className="studio-select-checkbox"
                      type="checkbox"
                      name="selected"
                      value={item.id}
                      defaultChecked={selectedIds.includes(item.id)}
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
            <span>{selectedIds.length} {selectedIds.length === 1 ? "item selecionado" : "itens selecionados"} após aplicar a seleção</span>
            <button type="submit" name="intent" value="clear">Limpar seleção</button>
          </div>

          <button className="button button-primary studio-complete-button" type="submit" name="intent" value="confirm">
            Concluído — enviar para a caixa de texto
          </button>
        </form>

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
        <div className="preview-meta"><span>{context.length.toLocaleString("pt-BR")} caracteres</span><span>{confirmedItemsCount} itens incluídos</span></div>
        <div className="preview-actions">
          <CopyContextButton text={context} disabled={confirmedItemsCount === 0} />
          <span className="studio-preview-hint">Você também pode clicar na caixa, pressionar Ctrl + A e depois Ctrl + C.</span>
        </div>
        <p className="copy-help" role="status">{feedback || (confirmedItemsCount ? "Seleção confirmada. O contexto está pronto para copiar." : "Marque suas criações e clique em Concluído para preencher esta caixa.")}</p>
      </div>
    </section>
  );
}
