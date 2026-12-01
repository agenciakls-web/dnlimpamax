"use client"

import Image from "next/image"
import Link from "next/link"
import { contact, navigation, services } from "@/app/site-data"

function closeNavigationMenus(event) {
  const header = event.currentTarget.closest(".site-header")
  header?.querySelectorAll("details").forEach((menu) => {
    menu.open = false
  })
}

function ServiceMenuLinks({ className }) {
  return (
    <div className={className}>
      <Link className="service-menu-overview" href="/servicos" onClick={closeNavigationMenus}>Todos os serviços</Link>
      <span className="service-menu-separator" aria-hidden="true" />
      {services.map((service) => (
        <Link href={`/servicos/${service.slug}`} key={service.slug} onClick={closeNavigationMenus}>
          {service.title}
        </Link>
      ))}
    </div>
  )
}

function ServicesMenu({ mobile = false }) {
  if (mobile) {
    return (
      <details className="mobile-services">
        <summary>Serviços <span className="service-menu-chevron" aria-hidden="true" /></summary>
        <ServiceMenuLinks className="mobile-service-links" />
      </details>
    )
  }

  return (
    <details className="desktop-services">
        <summary>Serviços <span className="service-menu-chevron" aria-hidden="true" /></summary>
      <ServiceMenuLinks className="desktop-service-links" />
    </details>
  )
}

function NavigationLinks({ className }) {
  const mobile = className === "mobile-nav-panel"
  const homeLink = navigation.find((item) => item.href === "/")
  const secondaryLinks = navigation.filter((item) => item.href !== "/" && item.href !== "/servicos")

  return (
    <nav className={className} aria-label="Navegação principal">
      <Link href={homeLink.href} onClick={closeNavigationMenus}>{homeLink.label}</Link>
      <ServicesMenu mobile={mobile} />
      {secondaryLinks.map((item) => (
        <Link key={item.href} href={item.href} onClick={closeNavigationMenus}>{item.label}</Link>
      ))}
    </nav>
  )
}

export default function SiteHeader() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={contact.phoneHref} target="_blank" rel="noreferrer">
            <span className="topbar-label">Chame no WhatsApp</span> {contact.phone}
          </a>
          <a href={contact.emailHref}>{contact.email}</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="DN Limpa Max — página inicial" onClick={closeNavigationMenus}>
            <Image
              src="/img/logo-dn-limpa-max.png"
              alt="DN Limpa Max"
              width={196}
              height={120}
              priority
              sizes="196px"
            />
          </Link>
          <NavigationLinks className="desktop-nav" />
          <a className="button button--small header-cta" href={contact.whatsappHref} target="_blank" rel="noreferrer">
            Solicitar orçamento
          </a>
          <details className="mobile-menu">
            <summary aria-label="Abrir menu principal">
              <span className="menu-lines" aria-hidden="true"><i /><i /><i /></span>
            </summary>
            <NavigationLinks className="mobile-nav-panel" />
          </details>
        </div>
      </header>
    </>
  )
}
