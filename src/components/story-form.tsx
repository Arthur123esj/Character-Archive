"use client";

import { useActionState } from "react";
import { createStoryAction } from "@/lib/actions/stories";
import type { ActionState } from "@/lib/action-state";

const initialState: ActionState = {};

export function StoryForm() {
  const [state, formAction, pending] = useActionState(createStoryAction, initialState);

  return (
    <form className="archive-form editor-form story-editor-form" action={formAction}>
      <div className="form-section-heading"><span>01</span><div><strong>Identidade da história</strong><small>Título, gênero e apresentação</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="title">Título *</label>
          <input id="title" name="title" type="text" maxLength={140} placeholder="Ex.: A cidade que esqueceu o próprio nome" required />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="category">Categoria ou gênero</label>
          <input id="category" name="category" type="text" maxLength={100} placeholder="Ex.: Fantasia, aventura, ficção científica..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="summary">Resumo</label>
          <textarea id="summary" name="summary" maxLength={3000} rows={3} placeholder="Apresente sua história em poucas linhas..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="content">Texto da história *</label>
          <textarea id="content" name="content" minLength={10} maxLength={50000} rows={14} placeholder="Comece a escrever sua história..." required />
          <small className="field-help">Até 50.000 caracteres nesta primeira versão.</small>
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="externalUrl">Link externo (opcional)</label>
          <input id="externalUrl" name="externalUrl" type="url" maxLength={2000} placeholder="https://..." />
          <small className="field-help">Por exemplo, um link compartilhado de uma conversa ou aventura hospedada em outro serviço.</small>
        </div>
      </div>

      <div className="form-section-heading"><span>02</span><div><strong>Visibilidade</strong><small>Escolha quem poderá ler sua história</small></div></div>
      <div className="form-field">
        <label htmlFor="visibility">Quem poderá ver esta história?</label>
        <select id="visibility" name="visibility" defaultValue="PRIVATE">
          <option value="PRIVATE">Privada — somente eu</option>
          <option value="UNLISTED">Não listada — apenas quem tiver o link</option>
          <option value="PUBLIC">Pública — pode ser encontrada na seção Histórias</option>
        </select>
      </div>

      {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
      <div className="form-actions">
        <button className="button button-primary button-large" type="submit" disabled={pending}>{pending ? "Salvando..." : "Salvar história"}</button>
        <span>Os campos com * são obrigatórios.</span>
      </div>
    </form>
  );
}
