import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import shapes from "@/data/map-paths.json";
import { AS_OF } from "@/data/current";
import { SOURCES as S } from "@/data/national";
import { getState, STATES } from "@/data/states";
import { Fact, JumpNav, List, Section } from "@/components/ui";
import { ALLIANCE_LABEL, ALLIANCE_VAR, people, rupees } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => STATES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getState((await params).slug);
  return s ? { title: s.name, description: `${s.name} for MBA interviews. ${s.oneLiner}` } : {};
}
const NAV: [string, string][] = [["politics", "Politics"], ["history", "History"], ["places", "Places"], ["people", "People"], ["economy", "Economy"], ["issues", "Issues"], ["climate", "Climate and disasters"], ["questions", "Questions"]];
const SHAPES = shapes.states as Record<string, { d: string }>;

export default async function StatePage({ params }: Props) {
  const s = getState((await params).slug);
  if (!s) notFound();
  const n = s.now;
  const facts: [string, string][] = [
    ["Capital", s.capital], ["Formed", s.formed], ["Area", `${s.areaKm2.toLocaleString("en-IN")} sq km`], ["People", `${people(s.pop2011Lakh)} (Census 2011)`], ["Literacy", `${s.literacy}% (Census 2011)`], ["Languages", s.languages],
    ["Economy", n.gsdp ? `${rupees(n.gsdp)}, rank ${s.gsdpRank}` : "No separate figure found"], ["HDI, 2023", n.hdi ? `${n.hdi.toFixed(3)}, rank ${s.hdiRank}` : (n.hdiNote ?? "Not published")],
  ];
  const office: [string, string][] = [
    ...(n.cm ? [["Chief Minister", `${n.cm}, ${n.cmParty}, since ${n.cmSince}`] as [string, string]] : []),
    [n.headTitle, `${n.head}, since ${n.headSince}`],
    ["Governed by", n.alliance === "Central" ? "The central government, through the " + n.headTitle.toLowerCase() : n.alliance === "Other" ? `${n.cmParty}, outside both national alliances` : `${ALLIANCE_LABEL[n.alliance]}, led here by ${n.cmParty}`],
    ["State legislature", n.assembly ? (n.council ? `Two houses: Assembly (${n.assembly}) and Council (${n.council})` : `One house: Assembly with ${n.assembly} elected seats`) : "None"],
    ["In Parliament", `${n.lokSabha} in the Lok Sabha, ${n.rajyaSabha} in the Rajya Sabha`],
    ...(n.nextElection ? [["Next assembly election", n.nextElection] as [string, string]] : []),
  ];
  const top = n.election ? Math.max(...n.election.results.map((r) => r.seats)) : 1;
  const i = STATES.indexOf(s), prev = STATES[(i + STATES.length - 1) % STATES.length], next = STATES[(i + 1) % STATES.length];

  return (
    <article>
      <div className="grid items-center gap-6 md:grid-cols-[1fr_250px]">
        <div>
          <p className="text-muted"><Link href="/" className="text-link underline underline-offset-4">Map</Link>, {s.kind}, {s.region}</p>
          <h1 className="mt-1 text-4xl leading-tight sm:text-5xl">{s.name}</h1>
          {s.native !== s.name && <p className="text-2xl text-muted">{s.native}</p>}
          <p className="mt-3 max-w-[56ch] text-xl leading-snug">{s.oneLiner}</p>
        </div>
        <svg viewBox={`0 0 ${shapes.width} ${shapes.height}`} className="mx-auto hidden w-full md:block" role="img" aria-label={`${s.name} on the map of India`}>
          {STATES.map((o) => <path key={o.slug} d={SHAPES[o.slug].d} fill={o.slug === s.slug ? "var(--stamp)" : "var(--paper)"} stroke={o.slug === s.slug ? "var(--stamp)" : "var(--line)"} strokeWidth={o.slug === s.slug ? 5 : 1} />)}
        </svg>
      </div>
      <dl className="my-6 grid gap-x-8 rounded-lg border border-line bg-paper px-5 py-2 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([k, v]) => <div key={k} className="py-2.5"><dt className="text-sm text-muted">{k}</dt><dd className="font-bold leading-snug">{v}</dd></div>)}
      </dl>
      <JumpNav items={NAV} />

      <Section id="politics" title="Politics" intro={`Checked on ${AS_OF}.`} sources={[
        { label: "Chief ministers, Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_current_Indian_chief_ministers" }, { label: "Governors, Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_current_Indian_governors" }, S.eci]}>
        <div className="grid gap-10 lg:grid-cols-2">
          <dl>{office.map(([k, v]) => <div key={k} className="border-t border-line py-2.5"><dt className="text-sm text-muted">{k}</dt><dd className="flex items-baseline gap-2 font-medium">{k === "Governed by" && <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: ALLIANCE_VAR[n.alliance] }} />}{v}</dd></div>)}</dl>
          {n.election ? (
            <Fact title={`Assembly election, ${n.election.year}: seats won`}>
              <ul className="space-y-1.5">{n.election.results.map((r) => <li key={r.party} title={`${r.party}: ${r.seats} seats`} className="grid grid-cols-[7.500rem_1fr] items-center gap-3 leading-tight"><span>{r.party}</span><span className="flex items-center gap-2"><span className="h-3.5 min-w-0.5 rounded-r bg-ink/70" style={{ width: `${(r.seats / top) * 80}%` }} /><b className="tabular-nums">{r.seats}</b></span></li>)}</ul>
              {n.assembly && <p className="mt-3 text-sm text-muted">{Math.floor(n.assembly / 2) + 1} seats make a majority. {n.election.note}</p>}
            </Fact>
          ) : <p className="text-muted">This territory has no elected assembly. Laws come from Parliament and the central government runs it.</p>}
        </div>
      </Section>
      <Section id="history" title="History"><ol className="max-w-[70ch] space-y-3 border-l-2 border-stamp pl-5">{s.history.map((h) => <li key={h}>{h}</li>)}</ol></Section>
      <Section id="places" title="Places and cities"><div className="grid gap-8 sm:grid-cols-2"><Fact title="Famous places"><List items={s.places} /></Fact><Fact title="Major cities"><List items={s.cities} /></Fact></div></Section>
      <Section id="people" title="Famous people"><div className="grid gap-8 sm:grid-cols-3">
        {([["Leaders", s.people.leaders], ["Sport", s.people.sport], ["Business, arts and science", s.people.others]] as const).filter(([, l]) => l.length > 0).map(([t, l]) => <Fact key={t} title={t}><List items={l} /></Fact>)}
      </div></Section>
      <Section id="economy" title="Economy"><div className="grid gap-8 sm:grid-cols-2">
        <Fact title="Major products"><List items={s.products} /></Fact><Fact title="Economic centres"><List items={s.hubs} /></Fact><Fact title="Main exports"><List items={s.exports} /></Fact><Fact title="Farm products"><List items={s.farm} /></Fact>
      </div></Section>
      <Section id="issues" title="Major issues and coming events"><div className="grid gap-8 sm:grid-cols-2"><Fact title="Issues"><List items={s.issues} /></Fact><Fact title="Events to know"><List items={s.events} /></Fact></div></Section>
      <Section id="climate" title="Climate and disasters" sources={[S.monsoon, S.india2026]}>
        <p className="max-w-[68ch]">{s.climate}</p>
        {n.monsoon2026 !== undefined && <p className="mt-3 text-lg"><b>{Math.abs(n.monsoon2026)}% {n.monsoon2026 < 0 ? "below" : "above"} normal</b> rain in the 2026 monsoon.</p>}
        <div className="mt-6"><Fact title="Recent disasters"><List items={s.disasters} /></Fact></div>
      </Section>
      <Section id="questions" title="What a panel might ask"><ol className="max-w-[60ch] list-decimal space-y-3 pl-6 text-xl font-medium leading-snug marker:text-stamp">{s.questions.map((q) => <li key={q}>{q}</li>)}</ol></Section>
      <nav aria-label="Other states" className="flex justify-between gap-4 border-t border-line pt-5 font-bold text-link">
        <Link className="hover:underline" href={`/state/${prev.slug}`}>Previous: {prev.name}</Link><Link className="text-right hover:underline" href={`/state/${next.slug}`}>Next: {next.name}</Link>
      </nav>
    </article>
  );
}
