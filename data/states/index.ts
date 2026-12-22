import type { State } from "@/lib/types";
import { CURRENT } from "../current";
import { NORTH } from "./north";
import { SOUTH } from "./south";
import { WEST_CENTRAL } from "./west-central";
import { EAST } from "./east";
import { NORTHEAST } from "./northeast";
import { UTS } from "./uts";

const profiles = [...NORTH, ...SOUTH, ...WEST_CENTRAL, ...EAST, ...NORTHEAST, ...UTS];

const rankBy = (key: "hdi" | "gsdp") => {
  const values = profiles.map((p) => CURRENT[p.slug][key]).filter((v): v is number => v !== undefined);
  return (v?: number) => (v === undefined ? undefined : values.filter((x) => x > v).length + 1);
};
const hdiRank = rankBy("hdi");
const gsdpRank = rankBy("gsdp");

export const STATES: State[] = profiles
  .map((p) => ({ ...p, now: CURRENT[p.slug], hdiRank: hdiRank(CURRENT[p.slug].hdi), gsdpRank: gsdpRank(CURRENT[p.slug].gsdp) }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const getState = (slug: string) => STATES.find((s) => s.slug === slug);
