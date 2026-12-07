/**
 * The games on jdan.app. Order in PROJECTS is the order on the home page.
 * Each game gets a page at /<slug>/ built from these fields.
 */

/** A screenshot in public/shots, 960×600 WebP. */
export interface Shot {
  /** File name without extension, in public/shots. */
  file: string;
  /** One line under the picture; also its alt text. */
  caption: string;
}

/** A short heading with a sentence or two under it. */
export interface Point {
  title: string;
  text: string;
}

interface ProjectBase {
  /** Short id: the page path and the hero screenshot's file name. */
  slug: string;
  name: string;
  /** The page's headline, a few words. */
  tagline: string;
  /** What you do, in one or two sentences (card and page intro). */
  pitch: string;
  /** A few short paragraphs about the game. */
  about: readonly string[];
  /** What makes it what it is. */
  features: readonly Point[];
  /** Hero alt text. The hero image is public/shots/<slug>.webp. */
  hero: string;
  /** More screenshots, in order. */
  shots: readonly Shot[];
  status: "playable" | "early" | "prototype";
  /** Where the game stands today, one line. */
  progress: string;
  /** Accent, a pastel from the game's own palette. */
  accent: string;
}

/** A puzzle game whose point is to teach one subject, one idea at a time. */
interface Teacher extends ProjectBase {
  kind: "teacher";
  /** What you come away knowing, one line (card). */
  teaches: string;
  /** The road through the subject, in order. */
  path: readonly Point[];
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
    tagline: "Small train tycoon",
    pitch: "Lay track. Haul coal, wood, goods. Set signals. Grow network. Get paid.",
    about: [
      "Find mine. Find power station. Draw line. Station each end. Buy train. Train hauls. You get paid. Build more.",
      "Trains and cargo only. Straight track, 45° bends. Little bookkeeping. Hard part: network. Where line goes. How trains share it. What hill costs.",
    ],
    features: [
      {
        title: "Land matters",
        text: "Hills cost money. Heavy trains climb slow. Go round, cut through, or bridge.",
      },
      {
        title: "Signals, junctions",
        text: "Block and path signals keep trains apart. One line, many trains.",
      },
      {
        title: "Money bites",
        text: "Loan. Four locomotives. Busy track wears out and slows down. Pay to fix.",
      },
      {
        title: "Two views",
        text: "Plan from above. Tip map to isometric. Watch line climb hill.",
      },
    ],
    hero: "Coal train climbs isometric hill between two stations",
    shots: [
      { file: "trains-line", caption: "From above: coal line, mine to power station." },
      { file: "trains-hills", caption: "Hills and lakes. Map from seed." },
    ],
    status: "playable",
    progress: "Economy, slopes, bridges, wear, isometric view: in.",
    accent: "#bfe3c8",
  },
  {
    slug: "glow",
    name: "Glow",
    kind: "teacher",
    tagline: "Light village. Learn electricity.",
    pitch: "Wire village at dusk. Windows light up. Puzzles teach electricity.",
    teaches: "Circuits from zero: series, parallel, Ohm's law, relays, capacitors.",
    about: [
      "Emberford dark since old works on hill went quiet. You: apprentice to Wren, old lineworker. Villagers want light. One lamp over table. Porch light. Whole street.",
      "Each job, small puzzle. Place pieces. Draw wires. Flip main switch. See what happens. Real rules, small numbers. Board shows volts and amps. You see maths before you use maths.",
    ],
    features: [
      {
        title: "Power off to build",
        text: "Like real electrician. Wire up. Flip switch. Watch. Touch board, power goes off.",
      },
      {
        title: "See invisible",
        text: "Lenses show voltage as height, current as flow. Short circuit explains itself.",
      },
      {
        title: "Village story",
        text: "Each puzzle, someone's problem. Wren teaches. Villagers want light.",
      },
      {
        title: "Notebook",
        text: "Wren's old notebook keeps every rule learned. Look up any time.",
      },
    ],
    path: [
      {
        title: "Loops, switches",
        text: "Circuit is loop. Switch breaks loop. Short circuit skips lamp.",
      },
      { title: "Series, parallel", text: "Lamps in string: dim. Lamps side by side: bright. Why." },
      {
        title: "Limits, resistance",
        text: "Fuses. Ohm's law. Voltage dividers. Power = volts × amps.",
      },
      { title: "Logic, time", text: "Two-way switch. Diode. Relay latches. Capacitor fades." },
      { title: "Sun, wind", text: "Power comes and goes with weather." },
      {
        title: "Later: grid",
        text: "Motors, generators, AC, transformers. Whole town, whole day.",
      },
    ],
    hero: "Three lamps lit in parallel from one cell",
    shots: [
      { file: "glow-dialogue", caption: "Every job from someone in village." },
      { file: "glow-lesson", caption: "Short lesson opens each chapter." },
    ],
    status: "playable",
    progress: "15 chapters, 45 puzzles. Story going in.",
    accent: "#f9e3a0",
  },
  {
    slug: "graphicon",
    name: "Graphicon",
    kind: "teacher",
    tagline: "Touch graph theory",
    pitch: "Join nodes. Cut nodes. Picture makes sense. First edge to graph RAG.",
    teaches: "Graphs: degree, components, shortest paths, clusters, graph RAG.",
    about: [
      'For people who say "node" and "edge" at work. Want to really know. Each puzzle: small graph, one rule to make true. One piece. No loops. Every arrow leads home.',
      'Idea on board first. Name later. Degree is badge on node before word "degree". Algorithms run step by step, your speed. Guess next move before it happens.',
    ],
    features: [
      {
        title: "Join, cut, flip",
        text: "Few verbs. Small graphs. Fit in head.",
      },
      {
        title: "Watch algorithms",
        text: "Search, shortest path, spanning tree. One step at a time.",
      },
      {
        title: "Map is graph",
        text: "World map is graph of ideas. Pick own road.",
      },
      {
        title: "Small, honest",
        text: "Real definitions. Real algorithms. Nothing to unlearn.",
      },
    ],
    path: [
      { title: "Foundations", text: "Nodes, edges, degree, pieces, paths." },
      { title: "Direction, weights", text: "One-way edges. Sources, sinks. Cost on every road." },
      { title: "Search, shortest paths", text: "Breadth first. Depth first. Dijkstra." },
      { title: "Trees, kinds of graphs", text: "Spanning trees. Bipartite. Colouring." },
      { title: "Importance, communities", text: "Which nodes matter. Which belong together." },
      { title: "Graphs at work", text: "Knowledge graphs. Graph RAG." },
    ],
    hero: "Directed graph: arrows from one source down to sinks",
    shots: [
      { file: "graphicon-colours", caption: "Colour it. No two neighbours same." },
      { file: "graphicon-wheel", caption: "Wheel. One hub, five spokes." },
      { file: "graphicon-hello", caption: "First puzzle: join into one piece." },
    ],
    status: "early",
    progress: "Foundations, direction: playable. Colouring started.",
    accent: "#c4cbf0",
  },
  {
    slug: "descent",
    name: "Descent",
    kind: "teacher",
    tagline: "Machine learning. You first, then machine.",
    pitch:
      "Drag line through dots. Gradient descent does it better. First fit to tiny language model.",
    teaches: "How models learn: loss, gradients, overfitting, tiny language model.",
    about: [
      'For engineers who use machine learning. Want to know how it works. School maths enough. Derivative = "slope here".',
      "Try every algorithm yourself first. Fit line. Then watch gradient descent do same, better. Squares on board: errors. Average area: loss. Bottom of valley: train small transformer in browser.",
    ],
    features: [
      {
        title: "You first, then machine",
        text: 'Drag. Split. Pick. Then algorithm answers "how automate that?"',
      },
      {
        title: "Watch training",
        text: "Model trains step by step. Loss curve beside. Pause. Step. Predict.",
      },
      {
        title: "Tiny, honest models",
        text: "Two knobs. Ten. Few hundred. Small enough to see all.",
      },
      {
        title: "Walk down valley",
        text: "Map is loss landscape. Each chapter, little lower.",
      },
    ],
    path: [
      { title: "Foundations", text: "Data as points. Knobs. Loss. Walk downhill." },
      { title: "Regression, classification, clustering", text: "Predict numbers. Kinds. Groups." },
      { title: "Good model or lucky", text: "Overfitting. Validation. Trees." },
      { title: "Neural networks", text: "Neurons. Layers. Blame flows backwards." },
      { title: "Language models", text: "Embeddings. Attention. Tiny GPT names town streets." },
      { title: "ML at work", text: "Use models well. Know traps." },
    ],
    hero: "Six points, line, squared errors drawn as squares",
    shots: [
      { file: "descent-arrows", caption: "Arrows: which way each knob goes." },
      { file: "descent-valley", caption: "Gradient descent finds line." },
      { file: "descent-first-fit", caption: "First fit. Make squares small." },
    ],
    status: "prototype",
    progress: "Act 1, foundations, coming together.",
    accent: "#f6c8b0",
  },
];

/** The game's page on this site. */
export function projectPath(project: Pick<Project, "slug">): string {
  return `/${project.slug}/`;
}

export const STATUS_LABEL: Record<Project["status"], string> = {
  playable: "Well along",
  early: "Early",
  prototype: "Prototype",
};

export const GAMES = PROJECTS.filter((p): p is Game => p.kind === "game");
export const TEACHERS = PROJECTS.filter((p): p is Teacher => p.kind === "teacher");
