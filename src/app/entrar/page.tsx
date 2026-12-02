import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Entrar" };

export default function SignInPage() {
  return (
    <main className="auth-page content-width">
      <span className="section-kicker">SUA CONTA</span>
      <h1>Entre no seu <em>arquivo.</em></h1>
      <p>O sistema de contas ainda está sendo desenvolvido. Em breve você poderá acessar suas criações e projetos.</p>
      <div className="auth-placeholder"><span>✦</span><strong>Login em desenvolvimento</strong><small>Cadastro, autenticação e perfis serão implementados em uma próxima etapa.</small></div>
      <Link className="button button-outline" href="/">Voltar ao início</Link>
    </main>
  );
}
