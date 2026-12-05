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
    tagline: "A calm little train tycoon",
    pitch:
      "Lay track over hills, haul coal, wood and goods, set signals so trains don't meet, and grow a network that pays its way.",
    about: [
      "Trains is a small top-down railway tycoon. Find a mine and a power station, draw a line between them, put a station at each end and buy a train. It hauls, you get paid, you build more.",
      "It borrows the joy of the big railway games and leaves out most of the bookkeeping: trains and cargo only, track in straights and gentle 45° bends, and a map you can read at a glance. The hard part is the network itself: where the line goes, how trains share it, and what a hill costs you.",
    ],
    features: [
      {
        title: "Track that follows the land",
        text: "Hills cost money to climb and slow heavy trains down. Go round, cut through, or bridge the valley.",
      },
      {
        title: "Signals and junctions",
        text: "Block and path signals keep trains apart. Junctions, crossings and passing loops let one line carry many trains.",
      },
      {
        title: "An economy with some bite",
        text: "Take a loan, pick from four locomotives, and watch for wear: busy track slows down until you pay to fix it.",
      },
      {
        title: "Two ways to look",
        text: "Plan from above, then tip the map into an isometric view to see your lines climb the hills.",
      },
    ],
    hero: "A coal train climbing an isometric hillside between two stations",
    shots: [
      {
        file: "trains-line",
        caption: "From above: a coal line from the mine down to the power station.",
      },
      { file: "trains-hills", caption: "Pastel hills and lakes, generated from a seed." },
    ],
    status: "playable",
    progress: "Economy, slopes, bridges, wear and an isometric view are in.",
    accent: "#bfe3c8",
  },
  {
    slug: "glow",
    name: "Glow",
    kind: "teacher",
    tagline: "Light up a village, learn electricity",
    pitch:
      "Wire up a village at dusk and watch the windows light. Puzzles that teach electricity by doing.",
    teaches:
      "Circuits from first principles: series and parallel, Ohm's law, relays and capacitors.",
    about: [
      "Emberford has been dark since the old works on the hill went quiet. You are the new apprentice to Wren, a retired lineworker, and the villagers have jobs for you: one lamp over a table, a porch light, a whole street.",
      "Each job is a small puzzle. Place a few pieces, draw wires, flip the main switch and see what happens. Real rules, friendly numbers: the board shows volts and amps as you play, so the maths becomes something you notice before it becomes something you use.",
    ],
    features: [
      {
        title: "Build with the power off",
        text: "Like a real electrician: wire it up, flip the switch, watch. Touch the board and the power goes off by itself.",
      },
      {
        title: "See the invisible",
        text: "Lenses show voltage as height and current as flow, so a short circuit or a dim lamp explains itself.",
      },
      {
        title: "A village with a story",
        text: "Every puzzle is someone's problem. Wren teaches; the villagers just want light.",
      },
      {
        title: "A notebook to look things up",
        text: "Wren's old notebook collects every rule you've learned, ready when you need it again.",
      },
    ],
    path: [
      {
        title: "Loops and switches",
        text: "A circuit is a loop; a switch breaks it; a short circuit skips the lamp.",
      },
      {
        title: "Series and parallel",
        text: "Why lamps in a string glow dim and lamps side by side don't.",
      },
      {
        title: "Limits and resistance",
        text: "Fuses, Ohm's law, voltage dividers, and power as volts times amps.",
      },
      {
        title: "Logic and time",
        text: "Two-way switches, diodes, relays that latch, capacitors that fade.",
      },
      { title: "Sun and wind", text: "Power that comes and goes with the weather." },
      {
        title: "Later: the grid",
        text: "Motors and generators, then AC, transformers and a whole town through a day.",
      },
    ],
    hero: "Three lamps lit in parallel from one cell",
    shots: [
      { file: "glow-dialogue", caption: "Every job comes from someone in the village." },
      { file: "glow-lesson", caption: "A short lesson opens each chapter." },
    ],
    status: "playable",
    progress: "15 chapters and 45 puzzles; the story is being written in.",
    accent: "#f9e3a0",
  },
  {
    slug: "graphicon",
    name: "Graphicon",
    kind: "teacher",
    tagline: "Graph theory you can touch",
    pitch:
      "Join and cut nodes until the picture makes sense. A puzzle path through graph theory, from first edges to graph RAG.",
    teaches: "Graphs, from degree and components to shortest paths, clustering and graph RAG.",
    about: [
      'Graphicon is for people who already say "node" and "edge" at work and want to really understand them. Each puzzle is a small graph on graph paper, with one thing to make true: one piece, no loops, every arrow leading home.',
      "Ideas appear on the board before they get a name. Degree is the little badge on each node before it is ever called degree. Later, the algorithms play out step by step, at your speed, so you can guess the next move before it happens.",
    ],
    features: [
      {
        title: "Join, cut, flip",
        text: "A handful of verbs on small graphs you can hold in your head.",
      },
      {
        title: "Algorithms you can watch",
        text: "Search, shortest paths and spanning trees run one step at a time.",
      },
      {
        title: "A map that is a graph",
        text: "The world map is itself a graph of concepts. Choose your own road through it.",
      },
      {
        title: "Honest and small",
        text: "Real definitions, real algorithms, nothing you'll have to unlearn later.",
      },
    ],
    path: [
      { title: "Foundations", text: "Nodes, edges, degree, pieces and paths." },
      {
        title: "Direction and weights",
        text: "One-way edges, sources and sinks, costs on every road.",
      },
      {
        title: "Search and shortest paths",
        text: "Breadth first, depth first, Dijkstra and friends.",
      },
      { title: "Trees and kinds of graphs", text: "Spanning trees, bipartite graphs, colouring." },
      {
        title: "Importance and communities",
        text: "Which nodes matter, and which belong together.",
      },
      {
        title: "Graphs at work",
        text: "Knowledge graphs and graph RAG, built from what came before.",
      },
    ],
    hero: "A directed graph: arrows leading from one source down to its sinks",
    shots: [
      { file: "graphicon-colours", caption: "Colour it so no two neighbours match." },
      { file: "graphicon-wheel", caption: "A wheel: one hub, five spokes." },
      { file: "graphicon-hello", caption: "The first puzzle: join it into one piece." },
    ],
    status: "early",
    progress: "Foundations and direction are playable; colouring has begun.",
    accent: "#c4cbf0",
  },
  {
    slug: "descent",
    name: "Descent",
    kind: "teacher",
    tagline: "Machine learning, by hand first",
    pitch:
      "Drag a line through the dots, then let gradient descent do it better. From a first fit all the way to a tiny language model.",
    teaches:
      "How models learn: loss, gradients, overfitting, all the way to a tiny language model.",
    about: [
      'Descent is for engineers who use machine learning every day and want to know how it actually works. School maths is enough: a derivative is just "the slope here".',
      "Every algorithm is something you try by hand first. Fit the line yourself, then watch gradient descent do what you just did, only better. The squares on the board are the errors; their average area is the loss. By the bottom of the valley you train a small transformer in your browser.",
    ],
    features: [
      {
        title: "You first, then the machine",
        text: 'Drag, split, pick. Then see the algorithm answer "how would you automate that?"',
      },
      {
        title: "Training you can watch",
        text: "Every model trains one step at a time, loss curve alongside. Pause, step, predict.",
      },
      {
        title: "Tiny, honest models",
        text: "Two knobs, then ten, then a few hundred. Small enough to see all of it.",
      },
      {
        title: "A valley to walk down",
        text: "The map is a loss landscape. Every chapter takes you a little lower.",
      },
    ],
    path: [
      {
        title: "Foundations",
        text: "Data as points, a model's knobs, loss, and walking downhill.",
      },
      {
        title: "Regression, classification, clustering",
        text: "Predict numbers, kinds and groups.",
      },
      { title: "Good models and lucky ones", text: "Overfitting, validation, and trees." },
      { title: "Neural networks", text: "Neurons, layers, and how blame flows backwards." },
      {
        title: "Language models",
        text: "Embeddings, attention, and a tiny GPT that names the town's streets.",
      },
      { title: "ML at work", text: "Using models well, and knowing their traps." },
    ],
    hero: "Six points, a line, and the squared errors drawn as squares",
    shots: [
      { file: "descent-arrows", caption: "Arrows show which way each knob should go." },
      { file: "descent-valley", caption: "Gradient descent finding the line." },
      { file: "descent-first-fit", caption: "The first fit: make the squares small." },
    ],
    status: "prototype",
    progress: "Act 1, the foundations, is coming together.",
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
