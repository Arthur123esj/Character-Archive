"use client";

import { useActionState } from "react";
import { createUniverseAction } from "@/lib/actions/universes";
import type { ActionState } from "@/lib/action-state";

const initialState: ActionState = {};

export function UniverseForm() {
  const [state, formAction, pending] = useActionState(createUniverseAction, initialState);

  return (
    <form className="archive-form editor-form" action={formAction}>
      <div className="form-section-heading"><span>01</span><div><strong>Identidade do universo</strong><small>Nome, gênero e conceito central</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="name">Nome do universo *</label>
          <input id="name" name="name" type="text" maxLength={120} placeholder="Ex.: Crônicas de Âmbar" required />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="genre">Gênero ou estilo</label>
          <input id="genre" name="genre" type="text" maxLength={100} placeholder="Ex.: Fantasia épica, ficção científica, terror..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="description">Conceito e descrição geral *</label>
          <textarea id="description" name="description" minLength={5} maxLength={7000} rows={4} placeholder="Qual é a ideia central deste universo? O que o torna especial?" required />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="setting">Ambientação</label>
          <textarea id="setting" name="setting" maxLength={12000} rows={4} placeholder="Época, tecnologia, atmosfera, condições e contexto geral..." />
        </div>
      </div>

      <div className="form-section-heading"><span>02</span><div><strong>Construção do mundo</strong><small>Elementos que dão estrutura e coerência ao universo</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="geography">Geografia e localizações</label>
          <textarea id="geography" name="geography" maxLength={12000} rows={3} placeholder="Continentes, países, cidades, planetas, regiões e locais importantes..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="cultures">Povos e culturas</label>
          <textarea id="cultures" name="cultures" maxLength={12000} rows={3} placeholder="Espécies, povos, idiomas, costumes, religiões e tradições..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="factions">Facções e organizações</label>
          <textarea id="factions" name="factions" maxLength={12000} rows={3} placeholder="Reinos, guildas, governos, organizações, alianças e conflitos..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="rules">Regras e sistemas</label>
          <textarea id="rules" name="rules" maxLength={12000} rows={3} placeholder="Sistema de magia, tecnologia, leis naturais, economia e limites..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="timeline">Cronologia e acontecimentos</label>
          <textarea id="timeline" name="timeline" maxLength={12000} rows={3} placeholder="Eras, eventos históricos, guerras, descobertas e marcos importantes..." />
        </div>
      </div>

      <div className="form-section-heading"><span>03</span><div><strong>Visibilidade</strong><small>Você pode mudar essa escolha posteriormente</small></div></div>
      <div className="form-field">
        <label htmlFor="visibility">Quem poderá ver este universo?</label>
        <select id="visibility" name="visibility" defaultValue="PRIVATE">
          <option value="PRIVATE">Privado — somente eu</option>
          <option value="UNLISTED">Não listado — apenas quem tiver o link</option>
          <option value="PUBLIC">Público — pode aparecer na Biblioteca</option>
        </select>
      </div>

      {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
      <div className="form-actions">
        <button className="button button-primary button-large" type="submit" disabled={pending}>{pending ? "Salvando..." : "Salvar universo"}</button>
        <span>Os campos com * são obrigatórios.</span>
      </div>
    </form>
  );
}
