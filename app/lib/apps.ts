import type { AppEntry } from "../components/AppsAccordion";

export const apps: AppEntry[] = [
  {
    id: "1-minute-rule",
    name: "1 Minute Rule",
    icon: "/apps/one-minute-rule.png",
    iconAlt: "1 Minute Rule app icon",
    description:
      "A party game for groups. Pass one phone around, pick a category, and name as many as you can before the clock runs out.",
    highlights: [
      "30 second and 1 minute rounds",
      "Classics is free — unlock more packs with Pro",
    ],
  },
  {
    id: "gonaughty",
    name: "GoNaughty — Hot Games",
    icon: "/apps/gonaughty.jpg",
    iconAlt: "GoNaughty app icon",
    description:
      "Hot games for couples and adults — playful prompts and challenges to turn up the heat.",
  },
  {
    id: "nighty",
    name: "Nighty — Sleep and Sound",
    icon: "/apps/nighty.jpg",
    iconAlt: "Nighty app icon",
    status: "Can't find a good marketing method",
    storeUrl: "/go/nighty",
    description:
      "A sound library to help you unwind and fall asleep — calming audio designed for better rest.",
  },
  {
    id: "fab",
    name: "fab",
    icon: "/apps/fab.png",
    iconAlt: "FAB app icon",
    status: "Can't find a good marketing method",
    description:
      "A women's manifestation app — designed to help you set intentions, stay grounded, and bring what you want into focus.",
  },
  {
    id: "spill-it",
    name: "Spill It — Couples Questions",
    icon: "/apps/spill-it.png",
    iconAlt: "Spill It app icon",
    description:
      "A card game for couples. Draw a prompt, spill the truth, and deepen the conversation — one swipe at a time.",
    highlights: [
      "Top 100 Card Games in the UK on the App Store",
      "More than 10 million cards swiped",
    ],
    storeUrl: "/go/spill-it",
  },
];

export function getApp(id: string) {
  const app = apps.find((entry) => entry.id === id);
  if (!app) {
    throw new Error(`Unknown app: ${id}`);
  }
  return app;
}
