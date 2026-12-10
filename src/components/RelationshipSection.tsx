import { profile, relationship, tree, type GuideBlock } from '../data/relationship'
import { MapCrop } from './MapCrop'
import { Bullets, Sources, Steps } from './article'
import { H2, PageHeader } from './ui'

function Blocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((b) => (
        <div key={b.title}>
          <h3 className="mb-3 text-[17px] font-semibold text-ink">{b.title}</h3>
          <Bullets items={b.points} />
        </div>
      ))}
    </div>
  )
}

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="mt-8 space-y-2 text-[15px] leading-relaxed text-ink-soft">
      {items.map((r) => (
        <li key={r} className="border-l-2 border-accent/60 pl-4">
          {r}
        </li>
      ))}
    </ul>
  )
}

export function RelationshipSection() {
  return (
    <div>
      <PageHeader eyebrow="Slutten" title="Forhold og profil">
        Den beste slutten krever Hot Together (4/4) og Professional på både Jason og Lucia. Slik kommer du dit raskt.
      </PageHeader>

      <div className="space-y-16">
        <section id="treet">
          <H2>{tree.name}</H2>
          <p className="mb-6 text-[17px] leading-relaxed text-ink-soft">{tree.intro}</p>
          <p className="mb-4 text-[15px] leading-relaxed text-muted">{tree.loc.place}</p>
          <MapCrop loc={tree.loc} />
          <h3 className="mb-3 mt-10 text-[17px] font-semibold text-ink">Du trenger</h3>
          <Bullets items={tree.requirements} />
          <h3 className="mb-5 mt-10 text-[17px] font-semibold text-ink">Slik gjør du</h3>
          <Steps items={tree.steps} />
          <h3 className="mb-3 mt-10 text-[17px] font-semibold text-ink">Tips</h3>
          <Bullets items={tree.tips} />
          <div className="mt-8">
            <Sources urls={tree.sources} />
          </div>
        </section>

        <section id="forhold">
          <H2>Forholdet raskt opp</H2>
          <p className="mb-8 text-[17px] leading-relaxed text-ink-soft">{relationship.intro}</p>
          <Blocks blocks={relationship.blocks} />
          <Rules items={relationship.rules} />
          <div className="mt-8">
            <Sources urls={relationship.sources} />
          </div>
        </section>

        <section id="profil">
          <H2>Kriminell profil: Professional</H2>
          <p className="mb-8 text-[17px] leading-relaxed text-ink-soft">{profile.intro}</p>
          <Blocks blocks={profile.blocks} />
          <Rules items={profile.rules} />
          <div className="mt-8">
            <Sources urls={profile.sources} />
          </div>
        </section>
      </div>
    </div>
  )
}
