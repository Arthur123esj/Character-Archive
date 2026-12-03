import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { StoryForm } from "@/components/story-form";

export const metadata: Metadata = { title: "Nova história" };

export default async function NewStoryPage() {
  await requireUser();

  return (
    <main className="inner-page editor-page">
      <section className="page-hero content-width">
        <Link className="back-link" href="/historias">← Voltar às histórias</Link>
        <span className="section-kicker">03 — ARQUIVO DE NARRATIVAS</span>
        <h1>Crie uma nova <em>história.</em></h1>
        <p>Registre sua narrativa, adicione um link externo se desejar e escolha como ela será compartilhada.</p>
      </section>
      <section className="content-width editor-content">
        <StoryForm />
      </section>
    </main>
  );
}
