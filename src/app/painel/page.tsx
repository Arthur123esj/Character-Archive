import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Meu arquivo" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await requireUser();
  const [characterCount, universeCount, recentCharacters, recentUniverses] = await Promise.all([
    prisma.character.count({ where: { ownerId: user.id } }),
    prisma.universe.count({ where: { ownerId: user.id } }),
    prisma.character.findMany({ where: { ownerId: user.id }, select: { id: true, name: true, updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 4 }),
    prisma.universe.findMany({ where: { ownerId: user.id }, select: { id: true, name: true, updatedAt: true }, orderBy: { updatedAt: "desc" }, take: 4 }),
  ]);

  return (
    <main className="inner-page dashboard-page">
      <section className="content-width dashboard-welcome">
        <div>
          <span className="section-kicker">SEU ESPAÇO DE CRIAÇÃO</span>
          <h1>Bem-vindo, <em>{user.name}.</em></h1>
          <p>Este é o centro de controle das suas criações. Tudo o que você desenvolver ficará organizado aqui.</p>
        </div>
        <form action={logoutAction}><button className="button button-outline" type="submit">Sair da conta</button></form>
      </section>

      <section className="content-width dashboard-stats">
        <article className="dashboard-stat"><span>♙</span><div><strong>{characterCount}</strong><small>PERSONAGENS</small></div><Link href="/personagens">Abrir ↗</Link></article>
        <article className="dashboard-stat"><span>◉</span><div><strong>{universeCount}</strong><small>UNIVERSOS</small></div><Link href="/universos">Abrir ↗</Link></article>
        <article className="dashboard-stat"><span>✦</span><div><strong>Estúdio</strong><small>CONTEXTO PARA IA</small></div><Link href="/estudio">Abrir ↗</Link></article>
      </section>

      <section className="content-width dashboard-sections">
        <div className="dashboard-section">
          <div className="dashboard-section-heading"><div><span className="section-kicker">SEU CATÁLOGO</span><h2>Personagens recentes</h2></div><Link href="/personagens/novo" className="button button-primary button-small">＋ Criar personagem</Link></div>
          {recentCharacters.length ? <div className="dashboard-list">{recentCharacters.map((item) => <Link href={`/personagens/${item.id}`} key={item.id}><span className="dashboard-list-icon">♙</span><strong>{item.name}</strong><small>{item.updatedAt.toLocaleDateString("pt-BR")}</small><b>↗</b></Link>)}</div> : <div className="dashboard-empty"><p>Você ainda não criou personagens.</p><Link href="/personagens/novo">Criar o primeiro personagem ↗</Link></div>}
        </div>
        <div className="dashboard-section">
          <div className="dashboard-section-heading"><div><span className="section-kicker">SEUS MUNDOS</span><h2>Universos recentes</h2></div><Link href="/universos/novo" className="button button-primary button-small">＋ Criar universo</Link></div>
          {recentUniverses.length ? <div className="dashboard-list">{recentUniverses.map((item) => <Link href={`/universos/${item.id}`} key={item.id}><span className="dashboard-list-icon">◉</span><strong>{item.name}</strong><small>{item.updatedAt.toLocaleDateString("pt-BR")}</small><b>↗</b></Link>)}</div> : <div className="dashboard-empty"><p>Você ainda não criou universos.</p><Link href="/universos/novo">Construir o primeiro universo ↗</Link></div>}
        </div>
      </section>
    </main>
  );
}
