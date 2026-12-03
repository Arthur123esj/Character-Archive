import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Entrar" };

export default function SignInPage() {
  return (
    <main className="auth-page content-width">
      <div className="auth-page-intro">
        <span className="section-kicker">BEM-VINDO DE VOLTA</span>
        <h1>Entre no seu <em>arquivo.</em></h1>
        <p>Acesse suas criações e continue desenvolvendo os mundos que imaginou.</p>
      </div>
      <div className="auth-panel">
        <div className="auth-panel-heading"><span>✧</span><div><strong>Acessar conta</strong><small>Entre com seu e-mail e senha</small></div></div>
        <AuthForm mode="login" />
      </div>
      <Link className="back-link" href="/">← Voltar ao início</Link>
    </main>
  );
}
