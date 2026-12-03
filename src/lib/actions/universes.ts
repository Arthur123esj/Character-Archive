"use server";

import "server-only";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";

const visibilityValues = ["PRIVATE", "UNLISTED", "PUBLIC"] as const;
const optionalText = (formData: FormData, key: string) => {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
};

const universeSchema = z.object({
  name: z.string().trim().min(2, "O universo precisa ter um nome.").max(120),
  genre: z.string().max(100).nullable(),
  description: z.string().trim().min(5, "Descreva a ideia central do universo.").max(7000),
  setting: z.string().max(12000).nullable(),
  geography: z.string().max(12000).nullable(),
  cultures: z.string().max(12000).nullable(),
  factions: z.string().max(12000).nullable(),
  rules: z.string().max(12000).nullable(),
  timeline: z.string().max(12000).nullable(),
  visibility: z.enum(visibilityValues),
});

export async function createUniverseAction(_previous: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();

  const parsed = universeSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    genre: optionalText(formData, "genre"),
    description: String(formData.get("description") ?? ""),
    setting: optionalText(formData, "setting"),
    geography: optionalText(formData, "geography"),
    cultures: optionalText(formData, "cultures"),
    factions: optionalText(formData, "factions"),
    rules: optionalText(formData, "rules"),
    timeline: optionalText(formData, "timeline"),
    visibility: String(formData.get("visibility") ?? "PRIVATE"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confira os campos do universo." };
  }

  let universeId: string;
  try {
    const universe = await prisma.universe.create({
      data: {
        ownerId: user.id,
        ...parsed.data,
      },
      select: { id: true },
    });
    universeId = universe.id;
  } catch {
    return { error: "Não foi possível salvar o universo. Confira se o banco foi inicializado." };
  }

  revalidatePath("/universos");
  revalidatePath("/painel");
  revalidatePath("/personagens/novo");
  redirect(`/universos/${universeId}`);
}


export async function deleteUniverseAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  if (!id || id.length > 100) notFound();

  const universe = await prisma.universe.findFirst({
    where: { id, ownerId: user.id },
    select: { id: true },
  });
  if (!universe) notFound();

  // Removing a universe only removes its relation links. Characters remain intact.
  await prisma.universe.delete({ where: { id: universe.id } });
  revalidatePath("/universos");
  revalidatePath("/personagens");
  revalidatePath("/painel");
  revalidatePath("/biblioteca");
  revalidatePath("/estudio");
  redirect("/universos");
}
