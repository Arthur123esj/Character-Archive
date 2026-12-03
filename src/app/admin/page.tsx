import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Administração" };
export const dynamic = "force-dynamic";

const visibilityLabels: Record<string, string> = {
  PUBLIC: "Público",
  UNLISTED: "Não listado",
  PRIVATE: "Privado",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function AdminPage() {
  const admin = await requireAdmin();

  const [
    userCount,
    characterCount,
    universeCount,
    publicCharacterCount,
    publicUniverseCount,
    recentUsers,
    recentCharacters,
    recentUniverses,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.character.count(),
    prisma.universe.count(),
    prisma.character.count({ where: { visibility: "PUBLIC" } }),
    prisma.universe.count({ where: { visibility: "PUBLIC" } }),
    prisma.user.findMany({
      select: { id: true, name: true, email: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.character.findMany({
      select: {
        id: true,
        name: true,
        visibility: true,
        createdAt: true,
        owner: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
    prisma.universe.findMany({
      select: {
        id: true,
        name: true,
        visibility: true,
        createdAt: true,
        owner: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  return (
    <main className="inner-page admin-page">
      <section className="content-width admin-welcome">
        <div>
          <span className="section-kicker">ÁREA RESTRITA · CHARACTER ARCHIVE</span>
          <h1>Painel de <em>administração.</em></h1>
          <p>Visão geral da plataforma, dos usuários e do conteúdo cadastrado.</p>
        </div>
        <div className="admin-identity">
          <span className="admin-identity-mark">♛</span>
          <div><small>SESSÃO ADMINISTRATIVA</small><strong>{admin.email}</strong></div>
        </div>
      </section>

      <section className="content-width admin-stats">
        <article className="admin-stat"><span>♙</span><div><strong>{userCount}</strong><small>USUÁRIOS CADASTRADOS</small></div></article>
        <article className="admin-stat"><span>♧</span><div><strong>{characterCount}</strong><small>PERSONAGENS</small></div></article>
        <article className="admin-stat"><span>◉</span><div><strong>{universeCount}</strong><small>UNIVERSOS</small></div></article>
        <article className="admin-stat"><span>✦</span><div><strong>{publicCharacterCount + publicUniverseCount}</strong><small>ITENS PÚBLICOS</small></div></article>
      </section>

      <section className="content-width admin-panels">
        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div><span className="section-kicker">CONTAS</span><h2>Usuários recentes</h2></div>
            <span className="admin-panel-count">{userCount} no total</span>
          </div>
          {recentUsers.length ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Nome</th><th>E-mail</th><th>Cadastro</th></tr></thead>
                <tbody>{recentUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td><td>{user.email}</td><td>{formatDate(user.createdAt)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : <p className="admin-empty">Ainda não existem contas cadastradas.</p>}
        </div>

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div><span className="section-kicker">CRIAÇÕES</span><h2>Personagens recentes</h2></div>
            <span className="admin-panel-count">{characterCount} no total</span>
          </div>
          {recentCharacters.length ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Personagem</th><th>Criador</th><th>Visibilidade</th><th>Data</th></tr></thead>
                <tbody>{recentCharacters.map((character) => (
                  <tr key={character.id}>
                    <td>{character.name}</td>
                    <td><span>{character.owner.name}</span><small>{character.owner.email}</small></td>
                    <td><span className={`admin-visibility ${character.visibility.toLowerCase()}`}>{visibilityLabels[character.visibility] ?? character.visibility}</span></td>
                    <td>{formatDate(character.createdAt)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : <p className="admin-empty">Ainda não existem personagens cadastrados.</p>}
        </div>

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div><span className="section-kicker">MUNDOS</span><h2>Universos recentes</h2></div>
            <span className="admin-panel-count">{universeCount} no total</span>
          </div>
          {recentUniverses.length ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Universo</th><th>Criador</th><th>Visibilidade</th><th>Data</th></tr></thead>
                <tbody>{recentUniverses.map((universe) => (
                  <tr key={universe.id}>
                    <td>{universe.name}</td>
                    <td><span>{universe.owner.name}</span><small>{universe.owner.email}</small></td>
                    <td><span className={`admin-visibility ${universe.visibility.toLowerCase()}`}>{visibilityLabels[universe.visibility] ?? universe.visibility}</span></td>
                    <td>{formatDate(universe.createdAt)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          ) : <p className="admin-empty">Ainda não existem universos cadastrados.</p>}
        </div>
      </section>
    </main>
  );
}
