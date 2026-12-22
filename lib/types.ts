export type Alliance = "NDA" | "INDIA" | "Other" | "Central";

/** Slow-moving reference facts. Edit in data/states/*.ts */
export interface StateProfile {
  slug: string;
  name: string;
  /** Name in the state's own script. */
  native: string;
  kind: "State" | "Union Territory";
  region: "North" | "South" | "East" | "West" | "Central" | "Northeast" | "Islands";
  capital: string;
  formed: string;
  areaKm2: number;
  /** Census 2011, in lakh, for the present-day boundary. */
  pop2011Lakh: number;
  /** Census 2011 literacy rate, percent. */
  literacy: number;
  languages: string;
  oneLiner: string;
  history: string[];
  places: string[];
  cities: string[];
  people: { leaders: string[]; sport: string[]; others: string[] };
  products: string[];
  hubs: string[];
  exports: string[];
  farm: string[];
  issues: string[];
  climate: string;
  disasters: string[];
  events: string[];
  /** Questions an interview panel could plausibly ask someone about this state. */
  questions: string[];
}

export interface Result { party: string; seats: number }

/** Fast-moving facts. Everything here is dated in data/current.ts */
export interface CurrentFacts {
  cm?: string;
  cmSince?: string;
  cmParty?: string;
  alliance: Alliance;
  head: string;
  headTitle: "Governor" | "Lieutenant Governor" | "Administrator";
  headSince?: string;
  assembly?: number;
  council?: number;
  lokSabha: number;
  rajyaSabha: number;
  election?: { year: number; results: Result[]; note?: string };
  nextElection?: string;
  /** Global Data Lab subnational HDI, 2023. */
  hdi?: number;
  hdiNote?: string;
  /** Nominal GSDP, lakh crore rupees. */
  gsdp?: number;
  /** 2026 southwest monsoon departure from normal, percent. */
  monsoon2026?: number;
}

export interface State extends StateProfile { now: CurrentFacts; hdiRank?: number; gsdpRank?: number }
export interface Source { label: string; url: string }
