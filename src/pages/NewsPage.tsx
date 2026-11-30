import { newsGroups, NEW_DAYS, updates } from '../data/news'
import { Icon } from '../components/Icon'
import { H2, NewsBadge, PageHeader } from '../components/ui'

const dateText = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' })

export function NewsPage() {
  return (
    <div>
      <PageHeader eyebrow="Endringslogg" title="Nytt i appen">
        Alt som er lagt til eller rettet. Merket «Nytt» eller «Oppdatert» står ved tingene i listene i {NEW_DAYS} dager.
      </PageHeader>

      <div className="space-y-16">
        {updates.map((u) => (
          <section key={u.title}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{dateText(u.date)}</p>
            <h2 className="font-serif text-3xl font-semibold text-ink">{u.title}</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-soft">{u.summary}</p>

            {u.other && u.other.length > 0 && (
              <ul className="mt-6 space-y-2">
                {u.other.map((o) => (
                  <li key={o.text} className="flex gap-2 text-[15px] leading-relaxed text-ink-soft">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {o.to ? (
                      <a href={o.to} className="hover:text-accent">
                        {o.text}
                      </a>
                    ) : (
                      o.text
                    )}
                  </li>
                ))}
              </ul>
            )}

            {newsGroups(u).map((g) => (
              <div key={g.title} className="mt-10">
                <H2>
                  {g.title} <span className="text-base font-normal text-muted">({g.links.length})</span>
                </H2>
                <ul className="divide-y divide-line border-y border-line">
                  {g.links.map((l) => (
                    <li key={l.to + l.label}>
                      <a href={l.to} className="group flex items-center gap-4 py-3.5">
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="text-[15px] font-medium text-ink transition group-hover:text-accent">{l.label}</span>
                            <NewsBadge kind={l.kind} />
                          </span>
                          {l.sub && <span className="mt-0.5 block text-sm text-muted">{l.sub}</span>}
                        </span>
                        <Icon name="right" className="size-4 shrink-0 text-faint transition group-hover:translate-x-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
