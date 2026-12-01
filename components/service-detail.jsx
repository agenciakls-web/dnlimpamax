import Image from "next/image"
import Link from "next/link"
import SectionHeading from "@/components/section-heading"
import ServiceGrid from "@/components/service-grid"
import { contact, getServiceWhatsAppHref, services } from "@/app/site-data"

const processSteps = [
  {
    title: "Conte o que você precisa",
    description: "Fale sobre a peça, o ambiente e o tipo de cuidado que está procurando.",
  },
  {
    title: "Receba orientação",
    description: "A equipe entende o seu caso e conversa com você sobre o serviço adequado.",
  },
  {
    title: "Combine o atendimento",
    description: "Com as informações alinhadas, vocês combinam os próximos passos e o orçamento.",
  },
]

export default function ServiceDetail({ service }) {
  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 4)
  const serviceWhatsAppHref = getServiceWhatsAppHref(service.title)

  return (
    <main>
      <section className="service-detail-hero">
        <div className="container service-detail-hero-layout">
          <div className="service-detail-copy">
            <Link className="service-breadcrumb" href="/servicos">← Todos os serviços</Link>
            <p className="eyebrow eyebrow--light">Serviço DN Limpa Max</p>
            <h1>{service.title}</h1>
            <p className="service-detail-lead">{service.lead}</p>
            <div className="hero-actions">
              <a className="button button--green" href={serviceWhatsAppHref} target="_blank" rel="noreferrer">
                Solicitar orçamento <span aria-hidden="true">↗</span>
              </a>
              <a className="button button--outline" href={contact.phoneHref} target="_blank" rel="noreferrer">Chamar no WhatsApp</a>
            </div>
            <p className="service-detail-note">Atendimento direto com a equipe DN Limpa Max.</p>
          </div>
          <figure className="service-detail-image">
            <Image src={service.image} alt={service.alt} fill priority sizes="(max-width: 760px) 100vw, 50vw" />
            <figcaption>{service.title} <span aria-hidden="true">·</span> DN Limpa Max</figcaption>
          </figure>
        </div>
      </section>

      <section className="section service-benefit-section">
        <div className="container">
          <SectionHeading
            eyebrow="Cuidado personalizado"
            title={service.detailTitle}
            description={service.detailDescription}
          />
          <div className="service-benefit-grid">
            {service.benefits.map((benefit, index) => (
              <article className="service-benefit-card" key={benefit}>
                <span aria-hidden="true">0{index + 1}</span>
                <p>{benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-process-section">
        <div className="container">
          <SectionHeading
            eyebrow="Simples e próximo"
            title="Como funciona o atendimento"
            description="Você conversa diretamente com a equipe e recebe orientação para decidir com tranquilidade."
          />
          <div className="service-process-grid">
            {processSteps.map((step, index) => (
              <article className="service-process-card" key={step.title}>
                <span className="service-process-number">0{index + 1}</span>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-faq-section">
        <div className="container">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title={`Sobre ${service.title.toLowerCase()}`}
            description="Se ainda tiver alguma dúvida, fale com a equipe. Vamos ajudar você a entender o serviço."
          />
          <div className="service-faq-list">
            <details>
              <summary>Como faço para pedir um orçamento?</summary>
              <p>Envie uma mensagem pelo WhatsApp contando o que precisa. Se puder, compartilhe também fotos e informações sobre o material para ajudar a equipe na orientação.</p>
            </details>
            <details>
              <summary>O atendimento é indicado para a minha peça?</summary>
              <p>A equipe pode conversar com você sobre o tipo e as condições da peça antes de confirmar o serviço. Entre em contato para receber uma orientação adequada ao seu caso.</p>
            </details>
          </div>
          <div className="service-faq-cta">
            <p>Quer conversar sobre {service.title.toLowerCase()}?</p>
            <a className="text-link" href={serviceWhatsAppHref} target="_blank" rel="noreferrer">Fale com a equipe DN Limpa Max <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="section service-related-section">
        <div className="container">
          <SectionHeading
            eyebrow="Outros cuidados"
            title="Conheça também nossos outros serviços"
            description="Encontre a opção mais adequada para os seus ambientes e suas peças."
          />
          <ServiceGrid services={relatedServices} />
          <div className="section-action">
            <Link className="text-link" href="/servicos">Ver todos os serviços <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="contact-banner">
        <div className="container contact-banner-inner">
          <div>
            <p className="eyebrow eyebrow--light">Vamos conversar?</p>
            <h2>Seu próximo passo para cuidar do seu estofado.</h2>
            <p>Conte para a equipe o que você precisa e solicite seu orçamento.</p>
          </div>
          <a className="button button--white" href={serviceWhatsAppHref} target="_blank" rel="noreferrer">
            Pedir orçamento <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}
