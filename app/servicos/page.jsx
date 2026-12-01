import SectionHeading from "@/components/section-heading"
import ServiceGrid from "@/components/service-grid"
import { contact } from "@/app/site-data"

export const metadata = {
  title: "Serviços",
  description: "Conheça os serviços de higienização e cuidado de estofados da DN Limpa Max.",
}

export default function ServicesPage() {
  return (
    <main>
      <section className="subpage-hero subpage-hero--services">
        <div className="container subpage-hero-content">
          <p className="eyebrow eyebrow--light">Serviços DN Limpa Max</p>
          <h1>O cuidado certo para cada estofado.</h1>
          <p>Conheça nossas opções de higienização e conservação para a sua casa ou empresa.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Nossas especialidades"
            title="Como podemos ajudar?"
            description="Escolha um serviço para falar com a nossa equipe. Vamos entender sua necessidade e orientar você."
          />
          <ServiceGrid />
        </div>
      </section>
      <section className="contact-banner">
        <div className="container contact-banner-inner">
          <div><p className="eyebrow eyebrow--light">Precisa de orientação?</p><h2>Conte para nós o que você precisa.</h2></div>
          <a className="button button--white" href={contact.whatsappHref} target="_blank" rel="noreferrer">Solicitar orçamento <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  )
}
