import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata = {
  title: {
    default: "DN Limpa Max | Limpeza e higienização de estofados",
    template: "%s | DN Limpa Max",
  },
  description:
    "Limpeza e higienização profissional de sofás, colchões, cadeiras e outros estofados. Peça um orçamento à DN Limpa Max.",
  applicationName: "DN Limpa Max",
  openGraph: {
    title: "DN Limpa Max | Limpeza e higienização de estofados",
    description:
      "Cuidado profissional para renovar seus estofados. Fale com a equipe DN Limpa Max.",
    locale: "pt_BR",
    type: "website",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123a58",
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
