import Image from "next/image"

export const metadata = {
  title: "Link Bio",
  description: "Acesse os canais da DN Limpa Max.",
}

const links = [
  {
    label: "Solicitar orçamento no WhatsApp",
    href: "https://wa.me/5521997323799?text=Ol%C3%A1%2C%20vim%20pelo%20site!",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dnlimpamax/",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/dnlimpamax",
  },
  {
    label: "Conheça nosso site",
    href: "https://dnlimpamax.com.br/",
  },
]

export default function LinkBioPage() {
  return (
    <main className="link-bio-page">
      <section className="link-bio-card">
        <Image
          className="link-bio-logo"
          src="/img/logo-circular.png"
          alt="DN Limpa Max"
          width={220}
          height={220}
          priority
        />
        <h1>DN Limpa Max</h1>
        <p className="link-bio-description">
          🛋️ Higienização profissional de estofados
          <br />
          ✨ Seu sofá limpo e renovado!
          <br />
          📲 Solicite seu orçamento aqui 👇
        </p>
        <nav className="link-bio-links" aria-label="Links da DN Limpa Max">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </section>
    </main>
  )
}
