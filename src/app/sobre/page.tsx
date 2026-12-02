import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sobre" };

const principles = [
  { n: "01", title: "Liberdade criativa", text: "Cada criador poderá escolher entre modelos guiados e estruturas personalizadas para registrar suas ideias." },
  { n: "02", title: "Mundos conectados", text: "Personagens, lugares, facções e histórias poderão se relacionar dentro de universos completos." },
  { n: "03", title: "Autoria e controle", text: "Visibilidade e autorização de uso serão escolhas explícitas de quem criou cada conteúdo." },
  { n: "04", title: "Colaboração", text: "Projetos poderão ser desenvolvidos em conjunto, com funções e permissões para cada participante." },
];

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="page-hero content-width">
        <span className="section-kicker">SOBRE O PROJETO</span>
        <h1>Um arquivo para <em>mundos inteiros.</em></h1>
        <p>O Character Archive nasce da ideia de que personagens, universos e histórias merecem mais do que anotações espalhadas. Eles merecem um espaço próprio, conectado e organizado.</p>
      </section>
      <section className="content-width about-content">
        <div className="about-lead"><span className="section-kicker">NOSSA PROPOSTA</span><h2>Transformar ideias em criações que possam ser <em>organizadas, expandidas e compartilhadas.</em></h2></div>
        <div className="principles-grid">{principles.map((item) => <article className="principle-card" key={item.n}><span>{item.n}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>
      <section className="home-about-band"><div className="content-width about-band-inner"><div><span className="section-kicker">EXPLORE</span><h2>Comece pelo que<br/><em>você quer criar.</em></h2></div><p>Conheça as áreas da plataforma e acompanhe a evolução do projeto. Esta primeira versão é um protótipo visual; recursos de cadastro, banco de dados e publicação serão implementados por etapas.</p><Link className="button button-primary" href="/personagens">Explorar personagens ↗</Link></div></section>
    </main>
  );
}
