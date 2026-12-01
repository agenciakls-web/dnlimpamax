import Image from "next/image"
import SectionHeading from "@/components/section-heading"
import { contact } from "@/app/site-data"

export const metadata = {
  title: "Sobre nós",
  description: "Conheça a DN Limpa Max e o cuidado por trás dos serviços de higienização de estofados.",
}

export default function AboutPage() {
  return (
    <main>
      <section className="subpage-hero">
        <div className="container subpage-hero-content">
          <p className="eyebrow eyebrow--light">Quem somos</p>
          <h1>Cuidado profissional, feito para o seu espaço.</h1>
          <p>A DN Limpa Max ajuda você a cuidar dos estofados que fazem parte da sua rotina.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-layout">
          <div className="about-image">
            <Image src="/img/higienizacao-sobre.png" alt="Profissional realizando higienização de estofado" fill sizes="(max-width: 800px) 100vw, 48vw" />
          </div>
          <div className="about-copy">
            <SectionHeading
              align="left"
              eyebrow="Sobre a DN Limpa Max"
              title="Mais cuidado para o que faz parte da sua casa."
              description="Trabalhamos com higienização e cuidados especializados para estofados, tapetes, colchões e outras superfícies."
            />
            <p>Nosso objetivo é tornar o cuidado dos seus ambientes mais simples, com atendimento próximo e orientação clara desde o primeiro contato.</p>
            <p>Cada material e cada situação pedem atenção própria. Por isso, conversamos com você para entender a necessidade e indicar o serviço adequado.</p>
            <a className="button button--green" href={contact.whatsappHref} target="_blank" rel="noreferrer">Converse com a equipe <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="section values-section">
        <div className="container">
          <SectionHeading eyebrow="Nosso compromisso" title="Um atendimento simples e cuidadoso" />
          <div className="value-grid">
            <article><span>01</span><h2>Escuta</h2><p>Entendemos o que você precisa antes de recomendar um serviço.</p></article>
            <article><span>02</span><h2>Atenção</h2><p>Tratamos cada peça de acordo com suas características e uso.</p></article>
            <article><span>03</span><h2>Proximidade</h2><p>Você fala diretamente com a equipe para acompanhar o atendimento.</p></article>
          </div>
        </div>
      </section>
    </main>
  )
}
