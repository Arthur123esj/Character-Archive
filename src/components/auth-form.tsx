"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction, registerAction } from "@/lib/actions/auth";
import type { ActionState } from "@/lib/action-state";

const initialState: ActionState = {};

export function AuthForm({ mode }: { mode: "register" | "login" }) {
  const action = mode === "register" ? registerAction : loginAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const isRegister = mode === "register";

  return (
    <form className="archive-form auth-form" action={formAction}>
      {isRegister && (
        <div className="form-field">
          <label htmlFor="name">Nome de exibição</label>
          <input id="name" name="name" type="text" autoComplete="name" minLength={2} maxLength={70} placeholder="Como você quer aparecer?" required />
        </div>
      )}
      <div className="form-field">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" required />
      </div>
      <div className="form-field">
        <label htmlFor="password">Senha</label>
        <input id="password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={isRegister ? 8 : 1} maxLength={72} placeholder={isRegister ? "Pelo menos 8 caracteres" : "Sua senha"} required />
      </div>
      {isRegister && (
        <div className="form-field">
          <label htmlFor="confirmPassword">Confirmar senha</label>
          <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" minLength={8} maxLength={72} placeholder="Digite a senha novamente" required />
        </div>
      )}
      {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}
      {state.success && <p className="form-feedback success" role="status">{state.success}</p>}
      <button className="button button-primary button-large form-submit" type="submit" disabled={pending}>
        {pending ? "Aguarde..." : isRegister ? "Criar minha conta" : "Entrar no meu arquivo"}
      </button>
      <p className="auth-switch">
        {isRegister ? "Já tem uma conta?" : "Ainda não tem uma conta?"}{" "}
        <Link href={isRegister ? "/entrar" : "/cadastro"}>{isRegister ? "Entrar" : "Criar conta"}</Link>
      </p>
      <p className="form-privacy">Sua senha é armazenada como hash seguro. Nunca salve ou compartilhe sua senha fora do Character Archive.</p>
    </form>
  );
}
