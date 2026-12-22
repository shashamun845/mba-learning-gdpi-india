import Link from "next/link";
import { IndiaMap, type MapState } from "@/components/india-map";
import { QuestionCard, type Q } from "@/components/question-card";
import { HEADLINE_STATS, QUESTIONS, SOURCES } from "@/data/national";
import { STATES } from "@/data/states";
import { Sources } from "@/components/ui";

const TOPICS = [
  ["history", "History", "From the Indus Valley to 1991 and after"], ["parliament", "Parliament", "Two houses, and how they are about to grow"], ["leaders", "Leaders", "President, Prime Minister and cabinet"], ["parties", "Parties", "Who stands for what, and where"],
  ["elections", "Elections", "Latest results and the 2027 calendar"], ["economy", "Economy", "Growth, exports and business hubs"], ["hdi", "Human development", "India's rank and every state's"], ["issues", "Major issues", "Twelve debates to have a view on"],
  ["farming", "Farming", "What India grows, and where"], ["climate", "Climate", "Seasons and the weak 2026 monsoon"], ["disasters", "Disasters", "What happened recently"], ["sport", "Sport", "Medals and names to know"], ["events", "Coming up", "Dates to watch through 2030"],
];

export default function Home() {
  const states: MapState[] = STATES.map((s) => ({
    slug: s.slug, name: s.name, native: s.native, kind: s.kind, capital: s.capital, oneLiner: s.oneLiner, pop: s.pop2011Lakh,
    cm: s.now.cm, cmParty: s.now.cmParty, head: s.now.head, headTitle: s.now.headTitle, alliance: s.now.alliance,
    hdi: s.now.hdi, hdiRank: s.hdiRank, gsdp: s.now.gsdp, gsdpRank: s.gsdpRank,
    products: s.products.slice(0, 3), people: [s.people.leaders[0], s.people.sport[0], s.people.others[0]].filter(Boolean), question: s.questions[0],
  }));
  const questions: Q[] = [
    ...QUESTIONS.map((text) => ({ text, about: "India", href: "/india" })),
    ...STATES.flatMap((s) => s.questions.map((text) => ({ text, about: s.name, href: `/state/${s.slug}` }))),
  ];
  return (
    <>
      <h1 className="text-4xl leading-tight sm:text-5xl">Know India before the panel asks</h1>
      <p className="mb-5 mt-2 max-w-[62ch] text-lg text-muted">Click a state for its politics, economy, history and people. Everything here is picked for MBA group discussions and personal interviews.</p>
      <IndiaMap states={states}>
        <section aria-labelledby="now" className="rounded-lg border border-line bg-paper p-5">
          <h2 id="now" className="text-3xl leading-tight">India right now</h2>
          <dl className="mt-3 divide-y divide-line">
            {HEADLINE_STATS.map((s) => (
              <div key={s.label} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-2.5">
                <dt className="font-medium">{s.label}</dt><dd className="text-2xl font-bold tabular-nums">{s.value}</dd><dd className="col-span-2 text-sm text-muted">{s.note}</dd>
              </div>
            ))}
          </dl>
          <Sources list={[SOURCES.imf, SOURCES.gdp, SOURCES.december, SOURCES.rbi, SOURCES.hdr, SOURCES.plfs]} />
        </section>
      </IndiaMap>
      <div className="mt-12"><QuestionCard questions={questions} /></div>
      <section aria-labelledby="topics" className="mt-12">
        <h2 id="topics" className="text-3xl">The national picture</h2>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map(([id, t, d]) => <li key={id} className="border-t border-line"><Link href={`/india#${id}`} className="group block py-3"><span className="text-lg font-bold group-hover:text-link group-hover:underline group-hover:underline-offset-4">{t}</span><span className="block text-muted">{d}</span></Link></li>)}
        </ul>
      </section>
      <section aria-labelledby="all" className="mt-12">
        <h2 id="all" className="text-3xl">All states and union territories</h2>
        {(["State", "Union Territory"] as const).map((kind) => (
          <div key={kind} className="mt-4"><h3 className="text-muted">{kind === "State" ? "28 states" : "8 union territories"}</h3>
            <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">{STATES.filter((s) => s.kind === kind).map((s) => <li key={s.slug}><Link className="inline-block py-1 font-medium text-link hover:underline" href={`/state/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
        ))}
      </section>
    </>
  );
}
