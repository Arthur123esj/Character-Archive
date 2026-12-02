import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Criar conta" };

export default function SignUpPage() {
  return (
    <main className="auth-page content-width">
      <span className="section-kicker">COMECE A CRIAR</span>
      <h1>Seu espaço começa <em>aqui.</em></h1>
      <p>Estamos preparando o cadastro do Character Archive. Em breve você poderá criar seu perfil e começar a organizar seus personagens e universos.</p>
      <div className="auth-placeholder"><span>✧</span><strong>Cadastro em desenvolvimento</strong><small>Esta versão é um protótipo visual e ainda não armazena contas ou dados de usuários.</small></div>
      <Link className="button button-outline" href="/">Voltar ao início</Link>
    </main>
  );
}
