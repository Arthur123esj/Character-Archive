"use client";

import { useState } from "react";

type Props = {
  text: string;
  disabled: boolean;
};

export function StudioExportActions({ text, disabled }: Props) {
  const [feedback, setFeedback] = useState("");

  async function copyContext() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback("Contexto copiado. Agora você pode colá-lo na sua ferramenta de IA.");
    } catch {
      setFeedback("A cópia automática foi bloqueada pelo navegador. Selecione a caixa de texto e use Ctrl + A, depois Ctrl + C.");
    }
  }

  function downloadContext() {
    try {
      const file = new Blob([text], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(file);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "character-archive-contexto.md";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setFeedback("Arquivo de contexto preparado para baixar.");
    } catch {
      setFeedback("Não foi possível preparar o arquivo neste navegador.");
    }
  }

  return (
    <>
      <div className="preview-actions">
        <button className="button button-primary" type="button" onClick={copyContext} disabled={disabled}>
          ▣ Copiar contexto
        </button>
        <button className="button button-outline" type="button" onClick={downloadContext} disabled={disabled}>
          ↓ Baixar .md
        </button>
      </div>
      <p className="copy-help" role="status">{feedback}</p>
    </>
  );
}
