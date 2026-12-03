import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return (
    <main className="auth-page content-width">
      <div className="auth-page-intro">
        <span className="section-kicker">COMECE A CRIAR</span>
        <h1>Seu espaço começa <em>aqui.</em></h1>
        <p>Crie sua conta para guardar personagens, construir universos e organizar suas histórias.</p>
      </div>
      <div className="auth-panel">
        <div className="auth-panel-heading"><span>✦</span><div><strong>Criar sua conta</strong><small>Seu arquivo pessoal começa aqui</small></div></div>
        <AuthForm mode="register" />
      </div>
      <Link className="back-link" href="/">← Voltar ao início</Link>
    </main>
  );
}
