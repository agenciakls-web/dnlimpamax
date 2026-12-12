import SiteChrome from "@/components/site-chrome"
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
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W89JGD6G"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1178562268217278');
              fbq('track', 'PageView');
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1178562268217278&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
      </body>
    </html>
  )
}
