export const SITE = {
  name: "MBA Learning",
  tagline: "India for GD and PI",
  description: "An interactive map of India for MBA interview prep: every state's politics, economy, history and people, plus daily headlines from major newspapers.",
  author: "Shashwat Mundada",
  linkedin: "https://www.linkedin.com/in/shashwat-mundada/",
  repo: "https://github.com/shashamun845/mba-learning-gdpi-india",
};
export const ALLIANCE_LABEL = { NDA: "NDA", INDIA: "INDIA bloc", Other: "Neither", Central: "Run by the Centre" } as const;
export const ALLIANCE_VAR = { NDA: "var(--nda)", INDIA: "var(--india)", Other: "var(--other)", Central: "var(--central)" } as const;
export const people = (lakh: number) => (lakh >= 100 ? `${(lakh / 100).toFixed(1)} crore` : `${lakh} lakh`);
export const rupees = (lakhCrore: number) => `₹${lakhCrore} lakh crore`;
