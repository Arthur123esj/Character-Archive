"use client";

import { useMemo, useState } from "react";

const universeText = "UNIVERSO: Crônicas de Âmbar. Um arquipélago de reinos conectados por rotas antigas de energia. Magia e tecnologia coexistem; alianças e conflitos moldam a política entre as ilhas.";
const arthurText = "PERSONAGEM: Arthur, o Arquiteto Arcano. Artífice de Combate que manifesta éter em armas, ferramentas e estruturas. É livre, leal às pessoas que considera família e adapta seu arsenal a cada desafio.";
const lyraText = "PERSONAGEM: Lyra. Guardiã das rotas de energia, observadora e estrategista, dedicada a proteger viajantes entre os reinos.";

export default function StudioPage() {
  const [includeUniverse, setIncludeUniverse] = useState(true);
  const [includeArthur, setIncludeArthur] = useState(true);
  const [includeLyra, setIncludeLyra] = useState(false);
  const [copied, setCopied] = useState(false);

  const context = useMemo(() => [
    "CHARACTER ARCHIVE — CONTEXTO PARA CRIAÇÃO DE HISTÓRIA",
    includeUniverse ? universeText : "",
    includeArthur ? arthurText : "",
    includeLyra ? lyraText : "",
    "INSTRUÇÕES: Preserve as características, motivações, habilidades, relações e limitações descritas. Respeite as regras do universo. Não altere fatos estabelecidos sem apresentar a mudança como parte da narrativa.",
  ].filter(Boolean).join("\n\n"), [includeUniverse, includeArthur, includeLyra]);

  async function copyContext() {
    try {
      await navigator.clipboard.writeText(context);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  }

  function downloadContext() {
    const file = new Blob([context], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "character-archive-contexto.md";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="inner-page studio-page">
      <section className="page-hero content-width">
        <span className="section-kicker">04 — FERRAMENTA DE CRIAÇÃO</span>
        <h1>Prepare o contexto.<br/><em>Crie do seu jeito.</em></h1>
        <p>Selecione personagens e universos que autorizem esse uso. O Estúdio organiza as informações em um texto para você copiar ou exportar e utilizar na IA que preferir.</p>
        <div className="studio-notice"><span>✦</span><div><strong>Sem IA integrada.</strong><p>O Character Archive não gera respostas nem cobra tokens. Você usa sua própria ferramenta de IA.</p></div></div>
      </section>

      <section className="content-width studio-workspace">
        <div className="studio-selection">
          <div className="listing-heading"><div><span className="section-kicker">ETAPA 01</span><h2>Monte sua seleção</h2></div><span className="demo-tag">EXEMPLO INTERATIVO</span></div>
          <p className="workspace-intro">Marque o que deseja incluir no contexto. Na versão completa, esta lista será preenchida com criações públicas que permitam reutilização em histórias.</p>
          <div className="selection-group">
            <span className="selection-label">UNIVERSOS</span>
            <label className="selection-card"><input type="checkbox" checked={includeUniverse} onChange={(event) => setIncludeUniverse(event.target.checked)} /><span className="selection-icon amber">◈</span><span className="selection-copy"><strong>Crônicas de Âmbar</strong><small>Universo • Ambientação e regras</small></span><span className="selection-check">✓</span></label>
          </div>
          <div className="selection-group">
            <span className="selection-label">PERSONAGENS</span>
            <label className="selection-card"><input type="checkbox" checked={includeArthur} onChange={(event) => setIncludeArthur(event.target.checked)} /><span className="selection-icon violet">✧</span><span className="selection-copy"><strong>Arthur, o Arquiteto Arcano</strong><small>Personagem • Poderes e personalidade</small></span><span className="selection-check">✓</span></label>
            <label className="selection-card"><input type="checkbox" checked={includeLyra} onChange={(event) => setIncludeLyra(event.target.checked)} /><span className="selection-icon blue">◇</span><span className="selection-copy"><strong>Lyra</strong><small>Personagem • Guardiã das rotas</small></span><span className="selection-check">✓</span></label>
          </div>
          <div className="permission-note"><span>ⓘ</span><p>Somente conteúdos que estejam públicos e com autorização de uso habilitada poderão ser adicionados. Os créditos dos criadores serão incluídos na exportação.</p></div>
        </div>

        <div className="studio-preview">
          <div className="preview-heading"><div><span className="status-dot" /> <strong>CONTEXTO GERADO</strong></div><span>MARKDOWN / TXT</span></div>
          <pre>{context}</pre>
          <div className="preview-meta"><span>{context.length.toLocaleString("pt-BR")} caracteres</span><span>Atualizado automaticamente</span></div>
          <div className="preview-actions"><button className="button button-primary" type="button" onClick={copyContext}>{copied ? "✓ Contexto copiado" : "▣ Copiar contexto"}</button><button className="button button-outline" type="button" onClick={downloadContext}>↓ Baixar .md</button></div>
          <p className="copy-help" role="status">{copied ? "Pronto! Agora é só colar na sua ferramenta de IA." : "Ajuste a seleção e o texto será atualizado automaticamente."}</p>
        </div>
      </section>
    </main>
  );
}
