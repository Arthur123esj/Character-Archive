"use client";

import { useActionState } from "react";
import { createCharacterAction } from "@/lib/actions/characters";
import type { ActionState } from "@/lib/action-state";

const initialState: ActionState = {};

type UniverseOption = { id: string; name: string };

export function CharacterForm({ universes }: { universes: UniverseOption[] }) {
  const [state, formAction, pending] = useActionState(createCharacterAction, initialState);

  return (
    <form className="archive-form editor-form" action={formAction}>
      <div className="form-section-heading"><span>01</span><div><strong>Identidade</strong><small>As informações principais do personagem</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="name">Nome do personagem *</label>
          <input id="name" name="name" type="text" maxLength={100} placeholder="Ex.: Arthur, o Arquiteto Arcano" required />
        </div>
        <div className="form-field">
          <label htmlFor="role">Título ou função</label>
          <input id="role" name="role" type="text" maxLength={100} placeholder="Ex.: Artífice de Combate" />
        </div>
        <div className="form-field">
          <label htmlFor="age">Idade</label>
          <input id="age" name="age" type="text" maxLength={40} placeholder="Ex.: 19 anos" />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="species">Espécie ou origem</label>
          <input id="species" name="species" type="text" maxLength={100} placeholder="Ex.: Humano, elfo, androide..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="description">Resumo do personagem *</label>
          <textarea id="description" name="description" minLength={5} maxLength={5000} rows={4} placeholder="Quem é esse personagem? Qual é sua história e seu papel?" required />
        </div>
      </div>

      <div className="form-section-heading"><span>02</span><div><strong>Características</strong><small>Descreva os detalhes que tornam o personagem único</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="appearance">Aparência</label>
          <textarea id="appearance" name="appearance" maxLength={8000} rows={3} placeholder="Aparência física, roupas, marcas, equipamentos..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="personality">Personalidade</label>
          <textarea id="personality" name="personality" maxLength={8000} rows={3} placeholder="Temperamento, valores, objetivos, medos e motivações..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="abilities">Habilidades e poderes</label>
          <textarea id="abilities" name="abilities" maxLength={12000} rows={4} placeholder="Poderes, técnicas, habilidades, equipamentos e limitações..." />
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="backstory">História e passado</label>
          <textarea id="backstory" name="backstory" maxLength={12000} rows={4} placeholder="Origem, acontecimentos importantes, relações e evolução..." />
        </div>
      </div>

      <div className="form-section-heading"><span>03</span><div><strong>Conexões e visibilidade</strong><small>Escolha o universo e quem poderá encontrar esta ficha</small></div></div>
      <div className="form-grid">
        <div className="form-field form-span-2">
          <label htmlFor="universeId">Vincular a um universo (opcional)</label>
          <select id="universeId" name="universeId" defaultValue="">
            <option value="">Personagem independente</option>
            {universes.map((universe) => <option value={universe.id} key={universe.id}>{universe.name}</option>)}
          </select>
          {universes.length === 0 && <small className="field-help">Você ainda não criou universos. Poderá vinculá-lo depois de criar um.</small>}
        </div>
        <div className="form-field form-span-2">
          <label htmlFor="visibility">Visibilidade</label>
          <select id="visibility" name="visibility" defaultValue="PRIVATE">
            <option value="PRIVATE">Privado — somente eu</option>
            <option value="UNLISTED">Não listado — apenas quem tiver o link</option>
            <option value="PUBLIC">Público — pode aparecer na Biblioteca</option>
          </select>
        </div>
      </div>

      {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
      <div className="form-actions">
        <button className="button button-primary button-large" type="submit" disabled={pending}>{pending ? "Salvando..." : "Salvar personagem"}</button>
        <span>Os campos com * são obrigatórios.</span>
      </div>
    </form>
  );
}
