import Image from "next/image"
import Link from "next/link"
import { contact, navigation } from "@/app/site-data"

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="DN Limpa Max — página inicial">
            <Image src="/img/logo-dn-limpa-max.png" alt="DN Limpa Max" width={174} height={106} sizes="174px" />
          </Link>
          <p>Cuidado profissional para renovar seus estofados e deixar seus ambientes mais agradáveis.</p>
        </div>
        <div className="footer-column">
          <h2>Navegação</h2>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </div>
        <div className="footer-column">
          <h2>Fale com a DN Limpa Max</h2>
          <a href={contact.phoneHref} target="_blank" rel="noreferrer">{contact.phone}</a>
          <a href={contact.emailHref}>{contact.email}</a>
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} DN Limpa Max. Todos os direitos reservados.</span>
          <span>Higienização profissional de estofados</span>
        </div>
      </div>
    </footer>
  )
}
