"use client";

import type { FormEvent } from "react";

type DeleteAction = (formData: FormData) => void | Promise<void>;

type Props = {
  id: string;
  label: string;
  confirmation: string;
  action: DeleteAction;
};

export function DeleteContentForm({ id, label, confirmation, action }: Props) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(confirmation)) {
      event.preventDefault();
    }
  }

  return (
    <form action={action} onSubmit={confirmDelete} className="delete-content-form">
      <input type="hidden" name="id" value={id} />
      <button className="button button-danger button-small" type="submit">
        {label}
      </button>
    </form>
  );
}
