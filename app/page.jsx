import Image from "next/image"
import Link from "next/link"
import SectionHeading from "@/components/section-heading"
import ServiceGrid from "@/components/service-grid"
import { contact } from "@/lib/site-data"

const results = [
  { image: "/img/resultados/antes-depois-1.jpg", alt: "Resultado de higienização de estofado — antes e depois" },
  { image: "/img/resultados/antes-depois-2.jpg", alt: "Estofado renovado após higienização profissional" },
  { image: "/img/resultados/antes-depois-3.jpg", alt: "Detalhe de um resultado de limpeza de estofado" },
]

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-content">
            <p className="eyebrow">Cuidado que transforma</p>
            <h1>Seu estofado renovado, com cuidado de verdade.</h1>
            <p className="hero-description">
              Higienização profissional para sofás, colchões, cadeiras e muito mais. Mais cuidado para os seus espaços e para o seu dia a dia.
            </p>
            <div className="hero-actions">
              <a className="button button--green" href={contact.whatsappHref} target="_blank" rel="noreferrer">
                Peça seu orçamento <span aria-hidden="true">↗</span>
              </a>
              <Link className="button button--outline button--outline-dark" href="/servicos">Conheça os serviços</Link>
            </div>
            <div className="hero-note"><span className="hero-note-dot" /> Atendimento pelo WhatsApp e telefone</div>
          </div>
          <figure className="hero-image">
            <Image
              src="/img/hero-sofa-limpo.png"
              alt="Sofá bege higienizado em uma sala iluminada e acolhedora"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
            <figcaption className="hero-image-caption">
              <span>Higienização profissional</span>
              <strong>Conforto renovado, casa mais leve</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-services" id="servicos">
        <div className="container">
          <SectionHeading
            eyebrow="O que fazemos"
            title="Cuidado especializado para cada superfície"
            description="Da sala ao quarto, oferecemos serviços para ajudar a conservar e renovar diferentes tipos de estofado."
          />
          <ServiceGrid />
          <div className="section-action">
            <Link className="text-link" href="/servicos">Ver todos os serviços <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container benefits-layout">
          <div className="benefits-image-wrap">
            <Image
              src="/img/exemplos/sofa-vantagens.png"
              alt="Sofá cuidado e pronto para aproveitar"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <div className="image-caption"><span>MaxClean</span><strong>Um novo cuidado para sua casa</strong></div>
          </div>
          <div className="benefits-copy">
            <SectionHeading
              align="left"
              eyebrow="Por que escolher a MaxClean"
              title="Mais conforto começa com um ambiente bem cuidado."
              description="Nossa equipe avalia cada necessidade para indicar o cuidado adequado ao seu estofado."
            />
            <ul className="check-list">
              <li><span aria-hidden="true">✓</span><div><strong>Atendimento próximo</strong><p>Converse diretamente com a equipe e tire suas dúvidas.</p></div></li>
              <li><span aria-hidden="true">✓</span><div><strong>Cuidado especializado</strong><p>Um serviço pensado para diferentes materiais e necessidades.</p></div></li>
              <li><span aria-hidden="true">✓</span><div><strong>Orçamento sem complicação</strong><p>Conte o que precisa pelo WhatsApp e receba orientação.</p></div></li>
            </ul>
            <a className="text-link" href={contact.whatsappHref} target="_blank" rel="noreferrer">Fale com a nossa equipe <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section results-section">
        <div className="container">
          <SectionHeading
            eyebrow="Nosso trabalho"
            title="Resultados que renovam os ambientes"
            description="Cada peça recebe atenção especial. Veja alguns registros do trabalho da MaxClean."
          />
          <div className="results-grid">
            {results.map((result, index) => (
              <figure className="result-card" key={result.image}>
                <Image src={result.image} alt={result.alt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                <figcaption><span>0{index + 1}</span><strong>Higienização MaxClean</strong></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container trust-inner">
          <div><p className="eyebrow">Confiança construída no cuidado</p><h2>Uma equipe pronta para atender você.</h2></div>
          <div className="trust-logos" aria-label="Empresas atendidas">
            <Image src="/img/exemplos/bradesco.png" alt="Bradesco" width={135} height={42} />
            <Image src="/img/exemplos/petrobras.png" alt="Petrobras" width={142} height={38} />
            <Image src="/img/exemplos/record.png" alt="Record" width={108} height={38} />
          </div>
        </div>
      </section>

      <section className="contact-banner">
        <div className="container contact-banner-inner">
          <div>
            <p className="eyebrow eyebrow--light">Seu próximo passo</p>
            <h2>Vamos cuidar melhor dos seus estofados?</h2>
            <p>Converse com a equipe MaxClean e solicite seu orçamento.</p>
          </div>
          <a className="button button--white" href={contact.whatsappHref} target="_blank" rel="noreferrer">Chamar no WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  )
}
