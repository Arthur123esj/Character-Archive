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

const characterSchema = z.object({
  name: z.string().trim().min(2, "O personagem precisa ter um nome.").max(100),
  role: z.string().max(100).nullable(),
  age: z.string().max(40).nullable(),
  species: z.string().max(100).nullable(),
  description: z.string().trim().min(5, "Conte um pouco sobre o personagem.").max(5000),
  appearance: z.string().max(8000).nullable(),
  personality: z.string().max(8000).nullable(),
  abilities: z.string().max(12000).nullable(),
  backstory: z.string().max(12000).nullable(),
  universeId: z.string().nullable(),
  visibility: z.enum(visibilityValues),
});

export async function createCharacterAction(_previous: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser();

  const parsed = characterSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    role: optionalText(formData, "role"),
    age: optionalText(formData, "age"),
    species: optionalText(formData, "species"),
    description: String(formData.get("description") ?? ""),
    appearance: optionalText(formData, "appearance"),
    personality: optionalText(formData, "personality"),
    abilities: optionalText(formData, "abilities"),
    backstory: optionalText(formData, "backstory"),
    universeId: optionalText(formData, "universeId"),
    visibility: String(formData.get("visibility") ?? "PRIVATE"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Confira os campos do personagem." };
  }

  let universeId: string | undefined;
  if (parsed.data.universeId) {
    const universe = await prisma.universe.findFirst({
      where: { id: parsed.data.universeId, ownerId: user.id },
      select: { id: true },
    });
    if (!universe) {
      return { error: "O universo selecionado não existe ou não pertence à sua conta." };
    }
    universeId = universe.id;
  }

  let characterId: string;
  try {
    const character = await prisma.character.create({
      data: {
        ownerId: user.id,
        name: parsed.data.name,
        role: parsed.data.role,
        age: parsed.data.age,
        species: parsed.data.species,
        description: parsed.data.description,
        appearance: parsed.data.appearance,
        personality: parsed.data.personality,
        abilities: parsed.data.abilities,
        backstory: parsed.data.backstory,
        visibility: parsed.data.visibility,
        ...(universeId ? { universes: { connect: { id: universeId } } } : {}),
      },
      select: { id: true },
    });
    characterId = character.id;
  } catch {
    return { error: "Não foi possível salvar o personagem. Confira se o banco foi inicializado." };
  }

  revalidatePath("/personagens");
  revalidatePath("/painel");
  redirect(`/personagens/${characterId}`);
}


export async function deleteCharacterAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  if (!id || id.length > 100) notFound();

  const character = await prisma.character.findFirst({
    where: { id, ownerId: user.id },
    select: { id: true },
  });
  if (!character) notFound();

  await prisma.character.delete({ where: { id: character.id } });
  revalidatePath("/personagens");
  revalidatePath("/universos");
  revalidatePath("/painel");
  revalidatePath("/biblioteca");
  revalidatePath("/estudio");
  redirect("/personagens");
}
