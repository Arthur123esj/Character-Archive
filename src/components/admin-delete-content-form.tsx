"use client";

import type { FormEvent } from "react";
import { adminDeleteContentAction } from "@/lib/actions/admin";

type Props = {
  id: string;
  targetType: "CHARACTER" | "UNIVERSE" | "STORY";
  name: string;
};

export function AdminDeleteContentForm({ id, targetType, name }: Props) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(`Moderar e excluir “${name}”? O conteúdo será removido permanentemente. Essa ação ficará registrada no histórico administrativo.`)) {
      event.preventDefault();
    }
  }

  return (
    <form action={adminDeleteContentAction} onSubmit={confirmDelete} className="admin-delete-form">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="targetType" value={targetType} />
      <input name="reason" type="text" maxLength={500} placeholder="Motivo (opcional)" aria-label={`Motivo da exclusão de ${name}`} />
      <button className="button button-danger button-small" type="submit">Remover</button>
    </form>
  );
}
