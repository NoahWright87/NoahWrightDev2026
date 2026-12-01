import type { CopyEntry } from "@/content/copy";

export interface ProjectImage {
  src: string;
  alt: string;
}

/**
 * Screenshots live in `public/images/projects/{id}/{n}.webp` (1280x720). They
 * were captured by running each project locally; see that folder's README.
 */
function projectImages(id: string, alts: string[]): ProjectImage[] {
  return alts.map((alt, i) => ({ src: `/images/projects/${id}/${i + 1}.webp`, alt }));
}

/**
 * Where a project is in its life. Shown as the first pill on its card.
 *   - prototype: proving out an idea; may not work end to end yet
 *   - beta:      usable now, still growing
 *   - stable:    does what it set out to do; maintained, not growing much
 *   - parked:    not being worked on right now
 */
export type ProjectStage = "prototype" | "beta" | "stable" | "parked";

export const STAGE_LABELS: Record<ProjectStage, string> = {
  prototype: "Prototype",
  beta: "Beta",
  stable: "Stable",
  parked: "Parked",
};

export interface Project {
  id: string;
  name: string;
  /**
   * One or two plain sentences: what it is, not how it's built. Marked by
   * author like everything in `src/content/copy.ts`.
   */
  summary: CopyEntry;
  /** What the project is about (Game Dev, Remote Work). Single words where possible. */
  tags: string[];
  /** @deprecated Being replaced by `stage`; not shown on the page. */
  status: "active" | "archived" | "wip";
  /*
   * Structured card fields. Optional while cards move to the new format one at
   * a time; a card that has them shows a facts list instead of relying on prose.
   */
  stage?: ProjectStage;
  /** Month the project started, as "YYYY-MM". */
  started?: string;
  /** The main technologies, one word each where possible. No implementation detail. */
  tech?: string[];
  /** What a visitor can use today, and what's planned. Names only. */
  features?: { ready: string[]; planned?: string[] };
  /** Empty until screenshots are captured; the card then shows no media. */
  images: ProjectImage[];
  /** Omit when a project has no hosted version. */
  liveUrl?: string;
  repoUrl: string;
}

/**
 * Manually curated project cards.
 * Keep entries in reverse-chronological order.
 */
export const projects: Project[] = [
  {
    id: "army-of-one",
    name: "Army of One - Control an army, one soldier at a time",
    summary: {
      author: "ai",
      text: "You play one soldier per life, and every past life replays as an echo beside the next one. Save a soldier you once watched die and you can pick them back up from the timeline later. Built with Phaser 4 on a headless simulation that the tests and a CLI can run too.",
    },
    tags: ["Game Dev", "Phaser", "Simulation", "TypeScript"],
    status: "wip",
    images: [],
    liveUrl: "https://noahwright87.github.io/army-of-one/",
    repoUrl: "https://github.com/NoahWright87/army-of-one",
  },
  {
    id: "level-up-learning",
    name: "Level Up Learning - School practice that levels you up",
    summary: {
      author: "ai",
      text: "Learning games for kids that track experience in each subject, so practice feels like leveling up a character. Spelling quizzes read words aloud, math sprints have combos and fireworks, and matching drills work for any subject, with progress saved in the browser for each player. A web rewrite of a desktop app I started in 2021, built with Next.js on my design system.",
    },
    tags: ["Next.js", "Education", "React", "TypeScript"],
    status: "active",
    images: [],
    liveUrl: "https://learning.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/LevelUpLearning",
  },
  {
    id: "bet-on-anything",
    name: "Bet on Anything - Friendly wagers with friends",
    summary: {
      author: "ai",
      text: "A game for friends and family: one person hosts a table, everyone joins with a room code, and you wager play-money chips on whatever's going on around you. Bets can have several guesses, the house backs \"Not that\", and everyone sees chips and payouts update live. Next.js front end on my design system, with a Cloudflare Workers backend that keeps one Durable Object per table.",
    },
    tags: ["Next.js", "Cloudflare Workers", "WebSockets", "TypeScript"],
    status: "wip",
    images: projectImages("bet-on-anything", [
      "The Bet on Anything landing page with a room code field, a JOIN button, and a HOST button",
      "A Bet on Anything table with two open bets, chip stacks for each guess, and the players' chips in the footer",
      "The New bet dialog asking for the bet, a first guess, and a stake in chips",
    ]),
    repoUrl: "https://github.com/NoahWright87/bet-on-anything",
  },
  {
    id: "vr",
    name: "VR - WebXR prototypes for the Quest",
    summary: {
      author: "ai",
      text: "A pile of WebXR experiments for the Meta Quest browser: no app store, no install, just open a link. Pistols at Dawn is the flagship sandbox, Punch Pop makes your fists the locomotion, and a set of shared interaction primitives ties it all together. Built with A-Frame and a small Vite multi-page build.",
    },
    tags: ["WebXR", "A-Frame", "VR", "Game Dev"],
    status: "active",
    images: projectImages("vr", [
      "The VR prototypes landing page with cards for Pistols at Dawn, Punch Pop, and Cube Pop",
      "Pistols at Dawn: a ghost-town main street under a welcome sign, with VR controllers in hand",
      "Punch Pop: colorful blocky figures on a checkered floor, with tracked hands up front",
    ]),
    liveUrl: "https://vr.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/vr",
  },
  {
    id: "gears",
    name: "Gears - A silly gear game and designer",
    summary: {
      author: "noah",
      text: "A small proof of concept for an infinite idle game. Procedurally generated gears let you click anywhere to build, earn coins, upgrade, and build some more.",
    },
    tags: ["Game Dev", "SVG", "JavaScript", "Vite"],
    status: "wip",
    images: projectImages("gears", [
      "The Gears game: a red gear with a dashed range ring and upgrade buttons",
      "The Gear Designer with a purple spoked gear and sliders for teeth, hub, and cutouts",
      "The Gear Designer with an orange 36-tooth gear, hexagon hub, and round cutouts",
    ]),
    liveUrl: "https://gears.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/gears",
  },
  {
    id: "wfh",
    name: "WFH - Games and icebreakers for remote teams",
    summary: {
      author: "ai",
      text: "Icebreakers and quick games for remote team meetings. Everything runs in the browser, so there's nothing to install.",
    },
    tags: ["Remote Work", "Games", "Icebreakers"],
    status: "wip",
    stage: "beta",
    started: "2026-08",
    tech: ["Astro", "React", "TypeScript"],
    features: {
      ready: ["Buzzword Bingo", "Two Truths and a Lie", "Would You Rather"],
      planned: ["Virtual Scavenger Hunt", "Desk Trivia", "Gratitude Round"],
    },
    images: [],
    liveUrl: "https://nw-wfh.netlify.app",
    repoUrl: "https://github.com/NoahWright87/wfh",
  },
  {
    id: "doors97",
    name: "Doors 97 - The OS that never was",
    summary: {
      author: "ai",
      text: "A late-90s desktop OS that never existed, running in your browser. Boot it up, poke around the Start menu, and play a dozen-plus built-in games like Bomb Finder, Jazzball, and Goober Dress-Up. It's where most of my toys and experiments end up, and a playground for interaction design and event-driven UI state.",
    },
    tags: ["Web App", "Retro UI", "Games"],
    status: "active",
    images: projectImages("doors97", [
      "Doors 97 desktop with the Start menu, My Doors, and a README window open",
      "Bomb Finder, a Minesweeper-style game, running in a Doors 97 window",
      "Goober Dress-Up, a cat dress-up game, running in a Doors 97 window",
    ]),
    liveUrl: "https://doors97.com",
    repoUrl: "https://github.com/NoahWright87/toybox",
  },
  {
    id: "nw-design",
    name: "NW Design - My custom React design system",
    summary: {
      author: "ai",
      text: "My custom React design system, built as a playground for reusable UI primitives and composable page layouts. It demonstrates typed theme tokens, SSR-safe component patterns, and a practical component library workflow.",
    },
    tags: ["React", "Design System", "TypeScript", "SSR"],
    status: "active",
    images: projectImages("nw-design", [
      "A sample portfolio site assembled entirely from NW Design components",
      "The NW Design Hero component with a rotating typewriter tagline",
      "NW Design Storybook showing the Card component and its controls",
    ]),
    liveUrl: "https://design.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/design",
  },
  {
    id: "swarm",
    name: "Swarm - if Katamari Damacy was a shmup",
    summary: {
      author: "ai",
      text: "A shmup where your allies are your upgrades: every level-up grows the swarm. Built entirely with AI, and every ship is geometry drawn in code at runtime, so there's no borrowed art anywhere. Endless waves, stacking upgrades, and a lot of moving parts.",
    },
    tags: ["Game Dev", "Canvas", "Game Loop", "TypeScript"],
    status: "active",
    images: projectImages("swarm", [
      "Swarm gameplay: a small squadron of cyan fighters facing enemy ships",
      "Swarm gameplay: a large swarm of allied fighters under fire",
      "Swarm level-up screen offering three upgrade cards",
    ]),
    liveUrl: "https://swarm.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/swarm-game",
  },
  {
    id: "lee",
    name: "Lee - A one-thumb naval autobattler",
    summary: {
      author: "ai",
      text: "Steer the boat with one thumb while your crew of Lees runs the guns, bails water, and boards enemy ships on their own. Sail a branching sea map between ports, spend gold on ships, crew, and parts, and take on rival boats and sea monsters called Nesses. Built with Phaser 3, one phase at a time, each testing whether a piece of the game is fun.",
    },
    tags: ["Game Dev", "Auto-Battler", "Phaser", "TypeScript"],
    status: "active",
    images: [],
    liveUrl: "https://lee.noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/lee",
  },
  {
    id: "repo-report",
    name: "Repo Report - Sprint reports without the slide deck",
    summary: {
      author: "ai",
      text: "An interactive sprint report viewer that replaces the usual slide deck. Each report is a JSON file of slides and widgets like metric tables, charts, markdown, and contributor summaries, so adding one needs no rebuild. Keyboard navigation, a slide picker, and dark mode included.",
    },
    tags: ["React", "Vite", "Data Viz", "TypeScript"],
    status: "active",
    images: [],
    liveUrl: "https://noahwright87.github.io/repo-report/",
    repoUrl: "https://github.com/NoahWright87/repo-report",
  },
  {
    id: "noahwrightdev2026",
    name: "This Site - My virtual business card and portfolio",
    summary: {
      author: "ai",
      text: "The site you're on: my online business card, portfolio, and side-project shelf. Built with Next.js and AI helpers, it doubles as a real-world demo of my own design system. Check out the branching career timeline on the resume page.",
    },
    tags: ["Next.js", "TypeScript", "Design System"],
    status: "active",
    images: projectImages("noahwrightdev2026", [
      "The home page of this site in light mode",
      "The branching career timeline on the resume page",
      "The home page of this site in dark mode",
    ]),
    liveUrl: "https://noahwright.dev",
    repoUrl: "https://github.com/NoahWright87/NoahWrightDev2026",
  },
];
