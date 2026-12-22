import type { Metadata } from "next";
import Link from "next/link";
import { Hemicycle } from "@/components/hemicycle";
import { Bars, Fact, JumpNav, List, Section } from "@/components/ui";
import * as N from "@/data/national";
import { AS_OF } from "@/data/current";
import { STATES } from "@/data/states";

export const metadata: Metadata = { title: "India", description: "India's history, Parliament, parties, elections, economy, human development, issues, farming, climate, disasters, sport and coming events, for MBA interviews." };
const S = N.SOURCES;
const NAV: [string, string][] = [["history", "History"], ["parliament", "Parliament"], ["leaders", "Leaders"], ["parties", "Parties"], ["elections", "Elections"], ["economy", "Economy"], ["hdi", "HDI"], ["issues", "Issues"], ["farming", "Farming"], ["climate", "Climate"], ["disasters", "Disasters"], ["sport", "Sport"], ["events", "Coming up"]];
const Place = ({ slug, children }: { slug?: string; children: React.ReactNode }) => (slug ? <Link className="font-bold text-link hover:underline" href={`/state/${slug}`}>{children}</Link> : <b>{children}</b>);

export default function India() {
  const ranked = STATES.filter((s) => s.now.hdi).sort((a, b) => b.now.hdi! - a.now.hdi!);
  return (
    <>
      <h1 className="text-5xl leading-tight">India</h1>
      <p className="mb-3 mt-1 text-lg text-muted">The national picture in thirteen short sections. Facts checked on {AS_OF}.</p>
      <JumpNav items={NAV} />

      <Section id="history" title="History" intro="Ten eras, each with a line you can use in an interview.">
        <ol className="relative space-y-6 border-l-2 border-stamp pl-6">
          {N.HISTORY.map((h) => <li key={h.era} className="relative"><span className="absolute -left-[1.950rem] top-2 size-3 rounded-full bg-stamp" /><h3 className="text-xl leading-tight">{h.era}</h3><p className="text-sm text-muted">{h.when}</p><p className="mt-1 max-w-[68ch]">{h.text}</p><p className="max-w-[68ch] text-muted">{h.use}</p></li>)}
        </ol>
      </Section>

      <Section id="parliament" title="Parliament and the state" intro="India is a parliamentary democracy with a federal structure." sources={[S.pibDelim, S.nextLS]}>
        <div className="grid gap-8 md:grid-cols-2">{N.PARLIAMENT.houses.map((h) => <div key={h.name}><h3 className="text-xl">{h.name}</h3><p className="text-muted">{h.tag}</p><p className="mt-2 font-medium">{h.seats}</p><p className="mb-3">{h.term}</p><List items={h.points} /></div>)}</div>
        <h3 className="mt-8 text-lg">Three arms of government</h3>
        <dl className="mt-2 divide-y divide-line border-y border-line">{N.PARLIAMENT.arms.map((a) => <div key={a.name} className="grid gap-x-4 py-2.5 sm:grid-cols-[9rem_12rem_1fr]"><dt className="font-bold">{a.name}</dt><dd>{a.does}</dd><dd className="text-muted">{a.who}</dd></div>)}</dl>
        <h3 className="mt-8 text-lg">How a bill becomes law</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 marker:font-bold marker:text-stamp">{N.PARLIAMENT.bill.map((b) => <li key={b}>{b}</li>)}</ol>
        <div className="mt-8 rounded-lg bg-paper p-5 sm:p-6"><h3 className="mb-3 text-xl">{N.PARLIAMENT.change.title}</h3><List items={N.PARLIAMENT.change.points} /></div>
      </Section>

      <Section id="leaders" title="Who holds office" sources={[S.officeHolders, S.india2027, S.cabinet]}>
        <ul className="grid gap-x-8 sm:grid-cols-2">{N.LEADERS.map((l) => <li key={l.role} className="border-t border-line py-3"><p className="text-sm text-muted">{l.role}</p><p className="text-xl font-bold leading-tight">{l.name}</p><p>Since {l.since}. {l.note}</p></li>)}</ul>
        <h3 className="mt-6 text-lg">Key cabinet ministers</h3>
        <p className="text-muted">As of 30 November 2026. Newspapers have been reporting a possible reshuffle, so check before your interview.</p>
        <dl className="mt-3 grid gap-x-8 sm:grid-cols-2">{N.CABINET.map(([n, p]) => <div key={n} className="border-t border-line py-2 leading-snug"><dt className="font-bold">{n}</dt><dd className="text-muted">{p}</dd></div>)}</dl>
      </Section>

      <Section id="parties" title="Political parties" intro="Six parties hold national status. Regional parties often decide who governs." sources={[S.parties, S.nextLS]}>
        <h3 className="mb-3 text-lg">Lok Sabha as elected in June 2024</h3>
        <Hemicycle />
        <h3 className="mt-9 text-lg">National parties</h3>
        <ul className="mt-2 grid gap-x-8 md:grid-cols-2">{N.PARTIES.national.map((p) => <li key={p.short} className="border-t border-line py-3"><h4 className="font-bold leading-tight">{p.name} ({p.short})</h4><p className="text-sm text-muted">Symbol: {p.symbol}. {p.lead}. Lok Sabha seats now: {p.ls}</p><p className="mt-1">{p.note}</p></li>)}</ul>
        <h3 className="mt-6 text-lg">Major regional parties</h3>
        <div className="mt-2 overflow-x-auto"><table className="w-full text-left"><thead className="text-sm text-muted"><tr><th className="py-2 font-medium">Party</th><th className="py-2 font-medium">Main base</th><th className="py-2 text-right font-medium">Lok Sabha seats</th></tr></thead><tbody>{N.PARTIES.regional.map(([n, w, s]) => <tr key={n} className="border-t border-line"><td className="py-2 pr-3 font-medium">{n}</td><td className="py-2 pr-3">{w}</td><td className="py-2 text-right tabular-nums">{s}</td></tr>)}</tbody></table></div>
        <p className="mt-3 text-sm text-muted">{N.PARTIES.note}</p>
      </Section>

      <Section id="elections" title="Elections" sources={[S.eci, S.bypolls, S.polls2027]}>
        <div className="grid gap-10 lg:grid-cols-2">
          <Fact title="Recent results"><ul>{N.ELECTIONS.recent.map((e) => <li key={e.where} className="border-t border-line py-2.5"><Place slug={e.slug}>{e.where}</Place> <span className="text-sm text-muted">{e.when}</span><p>{e.result}</p></li>)}</ul></Fact>
          <Fact title="Coming next"><ul>{N.ELECTIONS.upcoming.map((e) => <li key={e.where} className="border-t border-line py-2.5"><Place slug={e.slug}>{e.where}</Place> <span className="text-sm text-muted">{e.when}{e.seats > 0 && `, ${e.seats} seats`}</span><p>{e.stake}</p></li>)}</ul><p className="mt-2 text-sm text-muted">The Election Commission has not announced the 2027 dates yet.</p></Fact>
        </div>
      </Section>

      <Section id="economy" title="Economy and exports" sources={[S.gdp, S.exports, S.trade, S.budget]}>
        <div className="max-w-[72ch]"><List items={N.ECONOMY.facts} /></div>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <Fact title="Top goods exports, 2025-26 (US$ billion)"><Bars rows={N.EXPORTS_FY26} unit="$" /></Fact>
          <Fact title="Biggest buyers of Indian goods, 2025-26 (US$ billion)"><Bars rows={N.DESTINATIONS_FY26} unit="$" /></Fact>
        </div>
        <h3 className="mt-8 text-lg">Major economic centres</h3>
        <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">{N.ECONOMY.centres.map(([c, w, s]) => <li key={c} className="border-t border-line py-2"><Place slug={s}>{c}</Place><span className="block text-muted">{w}</span></li>)}</ul>
      </Section>

      <Section id="hdi" title="Human Development Index" intro="The UN measure of health, education and income. In the 2026 report India scored 0.700 and entered the High group for the first time." sources={[S.hdr, S.hdiStates]}>
        <dl className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">{N.HDI.stats.map(([k, v]) => <div key={k} className="border-t border-line py-3"><dt className="text-sm text-muted">{k}</dt><dd className="text-2xl font-bold">{v}</dd></div>)}</dl>
        <p className="mt-3 max-w-[68ch]">{N.HDI.neighbours} {N.HDI.insight}</p>
        <h3 className="mt-8 text-lg">States and union territories, 2023</h3>
        <p className="mb-4 text-muted">An older series than the national figure above, so compare states with each other and not with 0.700. Bars start at 0.5.</p>
        <ol className="gap-x-10 md:columns-2">
          {ranked.map((s) => <li key={s.slug} className="break-inside-avoid"><Link href={`/state/${s.slug}`} className="grid grid-cols-[1.750rem_minmax(7rem,10rem)_1fr] items-center gap-2 rounded py-1 leading-tight hover:bg-paper"><span className="text-right text-sm tabular-nums text-muted">{s.hdiRank}</span><span>{s.name.replace("Andaman and Nicobar Islands", "Andaman & Nicobar")}</span><span className="flex items-center gap-2"><span className="h-3 rounded-r" style={{ width: `${((s.now.hdi! - 0.5) / 0.31) * 72}%`, background: "var(--india)" }} /><span className="tabular-nums">{s.now.hdi!.toFixed(3)}</span></span></Link></li>)}
        </ol>
        <p className="mt-3 text-sm text-muted">Dadra and Nagar Haveli and Daman and Diu is published as two old territories, and Ladakh is counted with Jammu and Kashmir, so they have no rank here.</p>
      </Section>

      <Section id="issues" title="Major issues" intro="Take a side on each, then prepare the best argument against yourself." sources={[S.december, S.november, S.india2026]}>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">{N.ISSUES.map((g) => <div key={g.group}><h3 className="text-xl">{g.group}</h3><dl>{g.items.map(([t, d]) => <div key={t} className="border-t border-line py-2.5"><dt className="font-bold">{t}</dt><dd>{d}</dd></div>)}</dl></div>)}</div>
        <h3 className="mb-2 mt-6 text-lg">Questions to practise</h3><List items={N.QUESTIONS} />
      </Section>

      <Section id="farming" title="Farming" sources={[S.november, S.monsoon]}>
        <div className="max-w-[72ch]"><List items={N.FARM.facts} /></div>
        <dl className="mt-6 divide-y divide-line border-y border-line">{N.FARM.crops.map(([c, w, r]) => <div key={c} className="grid gap-x-4 py-2.5 sm:grid-cols-[8rem_1fr_1fr]"><dt className="font-bold">{c}</dt><dd>{w}</dd><dd className="text-muted">{r}</dd></div>)}</dl>
      </Section>

      <Section id="climate" title="Climate and weather" sources={[S.monsoon]}>
        <ul className="grid gap-x-8 sm:grid-cols-2">{N.CLIMATE.seasons.map((s) => <li key={s.name} className="border-t border-line py-3"><h3 className="text-lg">{s.name}</h3><p className="text-sm text-muted">{s.months}</p><p>{s.text}</p></li>)}</ul>
        <h3 className="mb-3 mt-6 text-lg">How dry was the 2026 monsoon? (percent below normal)</h3>
        <Bars rows={N.CLIMATE.monsoon.map(([name, v]) => ({ name, value: -v }))} max={25} color="var(--nda)" />
        <p className="mt-3 max-w-[68ch] text-muted">{N.CLIMATE.note}</p>
      </Section>

      <Section id="disasters" title="Recent disasters" intro="Tolls come from news reports and can change." sources={[S.disasters, S.india2026, S.december]}>
        <ul>{N.DISASTERS.map((d) => <li key={d.what} className="grid gap-x-4 border-t border-line py-2.5 sm:grid-cols-[9rem_1fr_1fr]"><span className="text-muted">{d.when}</span><span><b>{d.what}</b><span className="block text-sm text-muted">{d.where}</span></span><span>{d.toll}</span></li>)}</ul>
      </Section>

      <Section id="sport" title="Sport" sources={[S.asiad, S.sports]}>
        <ul className="grid gap-x-8 sm:grid-cols-2">{N.SPORT.headline.map(([e, r, d]) => <li key={e} className="border-t border-line py-3"><p className="text-sm text-muted">{e}</p><p className="text-2xl font-bold leading-tight">{r}</p><p>{d}</p></li>)}</ul>
        <h3 className="mt-6 text-lg">Names to know</h3>
        <dl className="mt-2 divide-y divide-line border-y border-line">{N.SPORT.people.map(([k, v]) => <div key={k} className="grid gap-x-4 py-2.5 sm:grid-cols-[12rem_1fr]"><dt className="font-bold">{k}</dt><dd>{v}</dd></div>)}</dl>
      </Section>

      <Section id="events" title="Coming up" sources={[S.india2027, S.cricket2027, S.kumbh, S.polls2027]}>
        <ol>{N.EVENTS.map((e) => <li key={e.what} className="grid gap-x-4 border-t border-line py-2.5 sm:grid-cols-[13rem_1fr_6rem]"><span className="font-bold">{e.when}</span><span>{e.what}</span><span className="text-sm text-muted">{e.type}</span></li>)}</ol>
      </Section>
    </>
  );
}
