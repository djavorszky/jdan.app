/** One game on the landing page. Order in PROJECTS is the order on the page. */
interface ProjectBase {
  /** Short id, also the subdomain and the screenshot name in public/shots. */
  slug: string;
  name: string;
  /** What you do, in one line. */
  pitch: string;
  status: "playable" | "early" | "prototype";
  /** Where the status stands today, shown next to the badge. */
  progress: string;
  /** Card accent, a pastel from the game's own palette. */
  accent: string;
}

/** A puzzle game whose point is to teach one subject, one idea at a time. */
interface Teacher extends ProjectBase {
  kind: "teacher";
  /** What you come away knowing. */
  teaches: string;
}

/** A game played for its own sake. */
interface Game extends ProjectBase {
  kind: "game";
}

export type Project = Teacher | Game;

export const PROJECTS: readonly Project[] = [
  {
    slug: "trains",
    name: "Trains",
    kind: "game",
    pitch:
      "A small, calm train tycoon. Lay track over hills, haul coal, wood and goods, set signals so trains don't meet, and grow a network that pays its way.",
    status: "playable",
    progress: "Economy, slopes, bridges, isometric view",
    accent: "#bfe3c8",
  },
  {
    slug: "glow",
    name: "Glow",
    kind: "teacher",
    pitch:
      "Wire up a village at dusk and watch the windows light. Puzzles that teach electricity by doing.",
    teaches:
      "Circuits from first principles: series and parallel, Ohm's law, relays and capacitors.",
    status: "playable",
    progress: "45 puzzles so far",
    accent: "#f9e3a0",
  },
  {
    slug: "graphicon",
    name: "Graphicon",
    kind: "teacher",
    pitch: "Join and cut nodes until the picture makes sense. A puzzle path through graph theory.",
    teaches: "Graphs, from degree and components to shortest paths, clustering and graph RAG.",
    status: "early",
    progress: "Foundations chapter",
    accent: "#c4cbf0",
  },
  {
    slug: "descent",
    name: "Descent",
    kind: "teacher",
    pitch:
      "Drag a line through the dots, then let gradient descent do it better. Machine learning, by hand first.",
    teaches:
      "How models learn: loss, gradients, overfitting, all the way to a tiny language model.",
    status: "prototype",
    progress: "First puzzle",
    accent: "#f6c8b0",
  },
];

/** Where a project is played. Each game has its own subdomain. */
export function projectUrl(project: Pick<Project, "slug">): string {
  return `https://${project.slug}.jdan.app/`;
}

export const STATUS_LABEL: Record<Project["status"], string> = {
  playable: "Playable",
  early: "Early",
  prototype: "Prototype",
};

export const GAMES = PROJECTS.filter((p): p is Game => p.kind === "game");
export const TEACHERS = PROJECTS.filter((p): p is Teacher => p.kind === "teacher");
