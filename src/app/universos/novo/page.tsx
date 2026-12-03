import type { Metadata } from "next";
import Link from "next/link";
import { UniverseForm } from "@/components/universe-form";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Novo universo" };
export const dynamic = "force-dynamic";

export default async function NewUniversePage() {
  await requireUser();

  return (
    <main className="inner-page">
      <section className="page-hero content-width editor-hero">
        <span className="section-kicker">CONSTRUÇÃO DE MUNDOS / NOVO UNIVERSO</span>
        <h1>Construa um <em>universo.</em></h1>
        <p>Registre a ideia central e depois detalhe geografia, culturas, facções, regras e a história do seu mundo.</p>
      </section>
      <section className="content-width editor-page-content">
        <div className="editor-topline"><Link className="back-link" href="/universos">← Voltar aos universos</Link><span>RASCUNHO SERÁ SALVO AO ENVIAR</span></div>
        <UniverseForm />
      </section>
    </main>
  );
}
