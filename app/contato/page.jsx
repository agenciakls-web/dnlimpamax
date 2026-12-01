import SectionHeading from "@/components/section-heading"
import { contact } from "@/app/site-data"

export const metadata = {
  title: "Contato",
  description: "Fale com a DN Limpa Max para tirar dúvidas ou solicitar um orçamento.",
}

export default function ContactPage() {
  return (
    <main>
      <section className="subpage-hero subpage-hero--contact">
        <div className="container subpage-hero-content">
          <p className="eyebrow eyebrow--light">Estamos por aqui</p>
          <h1>Vamos conversar sobre o que você precisa?</h1>
          <p>Escolha seu canal preferido e fale diretamente com a equipe DN Limpa Max.</p>
        </div>
      </section>
      <section className="section contact-page-section">
        <div className="container">
          <SectionHeading eyebrow="Entre em contato" title="Atendimento direto e sem complicação" description="Estamos prontos para responder suas dúvidas e ajudar com seu orçamento." />
          <div className="contact-options">
            <a className="contact-option contact-option--primary" href={contact.whatsappHref} target="_blank" rel="noreferrer">
              <span className="contact-option-label">Resposta rápida</span>
              <h2>WhatsApp</h2>
              <p>Envie uma mensagem para a equipe DN Limpa Max.</p>
              <strong>{contact.phone} <span aria-hidden="true">↗</span></strong>
            </a>
            <a className="contact-option" href={contact.phoneHref} target="_blank" rel="noreferrer">
              <span className="contact-option-label">Prefere WhatsApp?</span>
              <h2>Telefone</h2>
              <p>Converse com a equipe pelo WhatsApp.</p>
              <strong>{contact.phone} <span aria-hidden="true">→</span></strong>
            </a>
            <a className="contact-option" href={contact.emailHref}>
              <span className="contact-option-label">Fale por escrito</span>
              <h2>E-mail</h2>
              <p>Envie suas dúvidas para nossa caixa de entrada.</p>
              <strong>{contact.email} <span aria-hidden="true">→</span></strong>
            </a>
          </div>
          <p className="contact-note">Para solicitar um orçamento, informe o tipo de estofado e sua necessidade. A equipe retorna com as orientações.</p>
        </div>
      </section>
    </main>
  )
}
