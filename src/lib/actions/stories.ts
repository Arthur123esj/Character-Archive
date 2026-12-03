"use server";

import "server-only";

import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";

const storySchema = z.object({
  title: z.string().trim().min(2, "A história precisa ter um título.").max(140),
  category: z.string().trim().max(100).nullable(),
  summary: z.string().trim().max(3000).nullable(),
  content: z.string().trim().min(10, "Escreva pelo menos um pequeno trecho da história.").max(50000),
  externalUrl: z.string().url("Informe um link válido.").max(2000).refine((value) => value.startsWith("https://") || value.startsWith("http://"), "Use um link iniciado em http:// ou https://.").nullable(),
  visibility: z.enum(["PRIVATE", "UNLISTED", "PUBLIC"]),
});

const optionalText = (formData: FormData, key: string) => {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
};

export async function createStoryAction(_previous: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();
  const parsed = storySchema.safeParse({
    title: String(formData.get("title") ?? ""),
    category: optionalText(formData, "category"),
    summary: optionalText(formData, "summary"),
    content: String(formData.get("content") ?? ""),
    externalUrl: optionalText(formData, "externalUrl"),
    visibility: String(formData.get("visibility") ?? "PRIVATE"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confira os campos da história." };
  }

  let storyId: string;
  try {
    const story = await prisma.story.create({
      data: { ownerId: user.id, ...parsed.data },
      select: { id: true },
    });
    storyId = story.id;
  } catch {
    return { error: "Não foi possível salvar a história. Confira a conexão com o banco." };
  }

  revalidatePath("/historias");
  revalidatePath("/biblioteca");
  revalidatePath("/painel");
  redirect(`/historias/${storyId}`);
}

export async function deleteStoryAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  if (!id || id.length > 100) notFound();

  const story = await prisma.story.findFirst({
    where: { id, ownerId: user.id },
    select: { id: true },
  });
  if (!story) notFound();

  await prisma.story.delete({ where: { id: story.id } });
  revalidatePath("/historias");
  revalidatePath("/biblioteca");
  revalidatePath("/painel");
  redirect("/historias");
}
