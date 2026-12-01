import Image from "next/image"
import Link from "next/link"
import { services as allServices } from "@/app/site-data"

export default function ServiceGrid({ services = allServices }) {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <Link
          className="service-card"
          href={`/servicos/${service.slug}`}
          key={service.slug}
          aria-label={`Conheça o serviço: ${service.title}`}
        >
          <div className="service-card-image">
            <Image src={service.image} alt={service.alt} fill sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 260px" />
            <span className="service-card-arrow" aria-hidden="true">↗</span>
          </div>
          <div className="service-card-copy">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
