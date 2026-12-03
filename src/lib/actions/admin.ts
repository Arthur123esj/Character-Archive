"use server";

import "server-only";

import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type ContentType = "CHARACTER" | "UNIVERSE" | "STORY";

export async function adminDeleteContentAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const targetType = String(formData.get("targetType") ?? "") as ContentType;
  const reason = String(formData.get("reason") ?? "").trim().slice(0, 500) || null;

  if (!id || id.length > 100) notFound();
  if (!["CHARACTER", "UNIVERSE", "STORY"].includes(targetType)) notFound();

  if (targetType === "CHARACTER") {
    const target = await prisma.character.findUnique({
      where: { id },
      select: { id: true, name: true, owner: { select: { email: true } } },
    });
    if (!target) notFound();

    await prisma.$transaction(async (tx) => {
      await tx.adminModerationLog.create({
        data: {
          adminId: admin.id,
          adminEmail: admin.email,
          targetType,
          targetId: target.id,
          targetName: target.name,
          ownerEmail: target.owner.email,
          reason,
        },
      });
      await tx.character.delete({ where: { id: target.id } });
    });

    revalidatePath("/personagens");
    revalidatePath("/universos");
    revalidatePath(`/personagens/${id}`);
  } else if (targetType === "UNIVERSE") {
    const target = await prisma.universe.findUnique({
      where: { id },
      select: { id: true, name: true, owner: { select: { email: true } } },
    });
    if (!target) notFound();

    await prisma.$transaction(async (tx) => {
      await tx.adminModerationLog.create({
        data: {
          adminId: admin.id,
          adminEmail: admin.email,
          targetType,
          targetId: target.id,
          targetName: target.name,
          ownerEmail: target.owner.email,
          reason,
        },
      });
      // Deleting a universe removes only its join-table links, never its characters.
      await tx.universe.delete({ where: { id: target.id } });
    });

    revalidatePath("/universos");
    revalidatePath(`/universos/${id}`);
    revalidatePath("/personagens");
  } else {
    const target = await prisma.story.findUnique({
      where: { id },
      select: { id: true, title: true, owner: { select: { email: true } } },
    });
    if (!target) notFound();

    await prisma.$transaction(async (tx) => {
      await tx.adminModerationLog.create({
        data: {
          adminId: admin.id,
          adminEmail: admin.email,
          targetType,
          targetId: target.id,
          targetName: target.title,
          ownerEmail: target.owner.email,
          reason,
        },
      });
      await tx.story.delete({ where: { id: target.id } });
    });

    revalidatePath("/historias");
    revalidatePath(`/historias/${id}`);
  }

  revalidatePath("/admin");
  revalidatePath("/biblioteca");
  revalidatePath("/estudio");
  revalidatePath("/painel");
  redirect("/admin?moderation=deleted");
}
