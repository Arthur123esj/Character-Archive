"use server";

import "server-only";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { clearSession, createSession } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(70, "O nome deve ter no máximo 70 caracteres."),
  email: z.email("Informe um e-mail válido.").transform((value) => value.trim().toLowerCase()),
  password: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres.").max(72, "A senha deve ter no máximo 72 caracteres."),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não coincidem.",
  path: ["confirmPassword"],
});

export async function registerAction(_previous: ActionState, formData: FormData): Promise<ActionState> {
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    return { error: "Configure AUTH_SECRET no arquivo .env com pelo menos 32 caracteres." };
  }
  if (!process.env.DATABASE_URL) {
    return { error: "O banco de dados ainda não foi conectado. Configure DATABASE_URL no arquivo .env antes de criar sua conta." };
  }

  const parsed = registerSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confira os dados informados." };
  }

  const { name, email, password } = parsed.data;
  if (Buffer.byteLength(password, "utf8") > 72) {
    return { error: "A senha é muito longa. Use até 72 bytes." };
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { name, email, passwordHash },
      select: { id: true },
    });

    await createSession(user.id);
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return { error: "Já existe uma conta com esse e-mail." };
    }
    return { error: "Não foi possível criar sua conta. Verifique a conexão com o banco de dados e tente novamente." };
  }

  redirect("/painel");
}

const loginSchema = z.object({
  email: z.email("Informe um e-mail válido.").transform((value) => value.trim().toLowerCase()),
  password: z.string().min(1, "Informe sua senha."),
});

export async function loginAction(_previous: ActionState, formData: FormData): Promise<ActionState> {
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    return { error: "Configure AUTH_SECRET no arquivo .env com pelo menos 32 caracteres." };
  }
  if (!process.env.DATABASE_URL) {
    return { error: "O banco de dados ainda não foi conectado. Configure DATABASE_URL no arquivo .env." };
  }

  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confira seus dados." };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true, passwordHash: true },
    });

    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      return { error: "E-mail ou senha incorretos." };
    }

    await createSession(user.id);
  } catch {
    return { error: "Não foi possível entrar. Verifique a configuração do banco de dados." };
  }

  redirect("/painel");
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}
