import { notFound } from "next/navigation"
import ServiceDetail from "@/components/service-detail"
import { services } from "@/app/site-data"

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    return { title: "Serviço não encontrado" }
  }

  const title = `${service.title} no Rio de Janeiro`
  const description = `${service.description} Solicite um orçamento à equipe DN Limpa Max.`

  return {
    title,
    description,
    alternates: { canonical: `/servicos/${service.slug}` },
    openGraph: {
      title: `${title} | DN Limpa Max`,
      description,
      images: [service.image],
      locale: "pt_BR",
      type: "website",
    },
  }
}

export default async function ServicePage({ params }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) {
    notFound()
  }

  return <ServiceDetail service={service} />
}
