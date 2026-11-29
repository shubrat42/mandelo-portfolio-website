import { clients, copy, type Lang } from '../content'

export default function Clients({ lang }: { lang: Lang }) {
  const t = copy[lang].clients
  const loop = [...clients, ...clients]

  return (
    <section className="clients" id="updates">
      <div className="clients__inner">
        <div className="container">
          <h2 className="title-h4 reveal">{t.title}</h2>
        </div>
        <div className="clients__marquee" aria-label={t.title}>
          <div className="clients__track">
            {loop.map((client, index) => (
              <a
                key={`${client.name}-${index}`}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="client-badge"
                style={{ '--r': index % 2 === 0 ? '-2deg' : '2deg' } as React.CSSProperties}
                aria-label={client.name}
              >
                <span className="client-badge__inner">
                  <img src={client.logo} alt={client.name} loading="lazy" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
