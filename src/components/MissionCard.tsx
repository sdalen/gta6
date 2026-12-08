import type { Character, Mission } from '../data/types'
import { Callout, Checkbox, NewsBadge } from './ui'
import { newsMark } from '../data/news'
import { chainFor, chainName } from '../data/chains'
import { duringFor, remindersFor, unlockedBy, type Reminder } from '../data/reminders'
import { Icon } from './Icon'
import { ChoiceBox } from './ChoiceBox'
import { optionalSlug } from '../data/extras'
import { href } from '../hooks/useRoute'
import { getLocation } from '../data/mapLocations'
import { MapCrop } from './MapCrop'

const charDot: Record<Character, string> = {
  Lucia: 'bg-pink-400',
  Jason: 'bg-sky-400',
  Begge: 'bg-accent',
}

export function ReminderList({ items, progress, onToggle }: { items: Reminder[]; progress?: Set<string>; onToggle?: (id: string) => void }) {
  return (
    <ul className="mt-1.5 space-y-1">
      {items.map((r) => {
        const ok = !!r.doneKey && !!progress?.has(r.doneKey)
        return (
          <li key={r.key} className="flex items-baseline gap-2">
            {onToggle ? (
              <button
                type="button"
                onClick={() => onToggle(r.doneKey)}
                aria-pressed={ok}
                aria-label={ok ? `Merk ${r.label} som ikke gjort` : `Merk ${r.label} som gjort`}
                className="group relative top-[3px] shrink-0 self-start"
              >
                <span
                  className={`grid size-[18px] place-items-center rounded-full border-2 transition ${
                    ok ? 'border-ok bg-ok text-on-ok' : 'border-frame group-hover:border-ok'
                  }`}
                >
                  {ok && <Icon name="check" className="size-2.5 [stroke-width:3.5]" />}
                </span>
              </button>
            ) : (
              <span className={ok ? 'text-ok' : 'text-faint'}>{ok ? '✓' : '○'}</span>
            )}
            {r.to ? (
              <a href={r.to} className={`hover:text-ink hover:underline ${ok ? 'text-muted line-through' : ''}`}>
                {r.label}
              </a>
            ) : onToggle ? (
              <button type="button" onClick={() => onToggle(r.doneKey)} className={`text-left hover:text-ink ${ok ? 'text-muted line-through' : ''}`}>
                {r.label}
              </button>
            ) : (
              <span className={ok ? 'text-muted line-through' : ''}>{r.label}</span>
            )}
            <span className="text-xs text-faint">
              {r.kind}
              {r.forMission && ` · før ${r.forMission}`}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

interface Props {
  mission: Mission
  index: number
  done: boolean
  spoilers: boolean
  onToggle: () => void
  progress?: Set<string>
  /** Huker av en påminnelse (samleobjekt, forberedelse) direkte i listen. */
  onToggleItem?: (id: string) => void
  /** Trekkspill: om detaljene vises, og hva som skjer når du trykker på oppdraget. */
  open: boolean
  onOpen: () => void
}

export function MissionCard({ mission, index, done, spoilers, onToggle, progress, onToggleItem, open, onOpen }: Props) {
  const reminders = remindersFor(mission.id)
  const during = duringFor(mission.id)
  const unlocks = unlockedBy(mission.id)
  const start = getLocation(`oppdrag:${mission.id}`)
  const chain = chainFor(mission.id)
  return (
    <li id={mission.id} className={`scroll-mt-24 ${open ? 'bg-surface/60 pb-6' : ''}`}>
      <div className="flex items-start gap-4 pt-4">
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={done}
          aria-label={done ? `Merk ${mission.name} som ikke fullført` : `Merk ${mission.name} som fullført`}
          className="group mt-0.5"
        >
          <Checkbox checked={done} />
        </button>

        <div className={`min-w-0 flex-1 transition ${done && !open ? 'opacity-40' : ''}`}>
          <button type="button" onClick={onOpen} aria-expanded={open} className="flex w-full items-start gap-3 pb-4 text-left">
          <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[17px] font-medium text-ink">{mission.name}</span>
            <span className="text-xs tabular-nums text-faint">#{index}</span>
            <NewsBadge kind={newsMark(`oppdrag:${mission.id}`)} />
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            {mission.character && (
              <span className="inline-flex items-center gap-1.5">
                <span className={`size-1.5 rounded-full ${charDot[mission.character]}`} />
                {mission.character}
              </span>
            )}
            {mission.task && <span>«{mission.task}»</span>}
            {mission.tag && <span className="font-medium text-gold">{mission.tag}</span>}
            {chain && chain.pos > 0 && (
              <span className="font-medium text-accent">Starter rett etter {chainName(chain.chain.missions[chain.pos - 1])}</span>
            )}
            {!open && !done && (reminders.length > 0 || mission.warning || chain?.chain.lockIn) && (
              <span className="inline-flex items-center gap-1 font-medium text-warn">
                <Icon name="alert" className="size-3.5" /> Husk før du starter
              </span>
            )}
            {!open && unlocks.length > 0 && <span className="text-faint">Låser opp {unlocks.length === 1 ? 'et sideoppdrag' : `${unlocks.length} sideoppdrag`}</span>}
          </span>
          </span>
          <Icon name="right" className={`mt-1 size-4 shrink-0 text-faint transition-transform ${open ? 'rotate-90' : ''}`} />
          </button>

          {open && (
          <div className="space-y-4">
            {chain && chain.pos === 0 && (
              <Callout tone={chain.chain.lockIn ? 'warn' : 'accent'} title={chain.chain.lockIn ? 'Ingen vei tilbake:' : 'Går rett over i neste:'}>
                <span className="font-medium text-ink">{chain.chain.missions.map(chainName).join(' → ')}</span>. Du får ikke gjort noe mellom
                oppdragene, så alt under «Husk før du starter» gjelder fra nå. {chain.chain.note}
                {chain.chain.confidence === 'middels' && <span className="text-faint"> Beskrevet av én guide.</span>}
              </Callout>
            )}
            {reminders.length > 0 && (
              <Callout tone="warn" title="Husk før du starter:">
                <ReminderList items={reminders} progress={progress} onToggle={onToggleItem} />
              </Callout>
            )}
            {during.length > 0 && (
              <Callout tone="accent" title="Underveis i oppdraget:">
                <ReminderList items={during} progress={progress} onToggle={onToggleItem} />
              </Callout>
            )}
            {mission.warning && (
              <Callout tone="warn" title="Før du starter:">
                {mission.warning}
              </Callout>
            )}
            {mission.choices &&
              (spoilers ? (
                <ChoiceBox choices={mission.choices} />
              ) : (
                <details className="group/c">
                  <summary className="cursor-pointer list-none text-sm font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
                    {mission.choices.length === 1 ? 'Vis valget i oppdraget' : `Vis de ${mission.choices.length} valgene i oppdraget`} (kan avsløre handlingen)
                  </summary>
                  <div className="mt-3">
                    <ChoiceBox choices={mission.choices} />
                  </div>
                </details>
              ))}

            {spoilers ? (
              <>
                <p className="text-[15px] leading-relaxed text-ink-soft">{mission.summary}</p>
                {mission.steps && (
                  <ol className="space-y-1.5 text-sm leading-relaxed text-muted">
                    {mission.steps.map((s, i) => (
                      <li key={s} className="flex gap-3">
                        <span className="w-4 shrink-0 text-right tabular-nums text-faint">{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                )}
              </>
            ) : (
              <p className="text-sm text-faint">Handlingen er skjult</p>
            )}

            {start && (
              <div>
                <h4 className="mb-2 text-xs uppercase tracking-[0.18em] text-muted">Her starter oppdraget</h4>
                <MapCrop loc={start} />
              </div>
            )}

            {unlocks.map((o) => (
              <Callout key={o.name} tone="neutral" title="Etter dette:">
                <span className="inline-flex flex-wrap items-center gap-x-1.5">
                  {o.hourglass && <Icon name="hourglass" className="size-3.5 text-gold" />}
                  <a href={href('valgfritt', optionalSlug(o.name))} className="font-medium text-ink hover:underline">
                    {o.name}
                  </a>
                  dukker opp. {o.note}
                </span>
              </Callout>
            ))}
            {mission.tip && (
              <Callout tone="accent" title="Tips:">
                {mission.tip}
              </Callout>
            )}
          </div>
          )}
        </div>
      </div>
    </li>
  )
}
