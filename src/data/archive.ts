export type ArchiveStatus = "Final" | "In expansion" | "Published" | "In production" | "Placeholder";

export interface ArchiveEntry {
  id: string;
  index?: string;
  title: string;
  type: string;
  status: string;
  summary: string;
  epistemicLabel?: string;
  actionLabel: string;
  href: string;
  isPlaceholderLink?: boolean;
  details?: string[];
  keyQuestions?: string[];
  sectionId?: string;
}

export interface PoemEntry {
  id: string;
  index: string;
  title: string;
  type: string;
  status: string;
  summary: string;
  stanzas: string[][];
  note: string;
}

export interface FloatingPanel {
  id: string;
  label: string;
  href: string;
  image: string;
  fallbackImage: string;
  alt: string;
  subtitle: string;
  featuredCanonId?: string;
  depth: number;
  className: string;
  tiltStyle: string;
}

export const SITE_INFO = {
  wordmark: "SAKIB",
  name: "Sakib",
  subtitle:
    "Independent researcher and writer from Bangladesh, building philosophical frameworks that reduce to daily action.",
  shortBio:
    "Sakib is a student, independent researcher, and writer from Bangladesh. He builds philosophical frameworks — on attention, identity, proof, intention, and merit — and applies them through essays, video scripts, documentary, and poetry. He works oral-first: speak the raw thought, clear the boundaries, then compile.",
  longBio:
    "Sakib is a student, independent researcher, and writer based in Bangladesh. His work begins with a simple test: if a philosophical framework cannot clarify a decision, shape attention, or alter ordinary conduct inside a single day, it remains incomplete. Across theoretical papers, applied essays, spoken video scripts, documentary film, and poetry, he documents frameworks examining how observers draw boundaries, verify proof, form intention, and recognize merit. Each piece is assembled slowly—spoken aloud first, stripped of loose claims, and labeled honestly according to what is reasoned, observed, or still open to revision.",
  youtubeLabel: "The Sakib Mind",
  youtubeUrl: "https://www.youtube.com/@TheSakibMind",
  contactEmail: "contact@sakib-archive.example",
  copyright: "All work © Sakib. Please cite if quoting.",
  openness: "Open to publication, collaboration, and review.",
};

export const FLOATING_PANELS: FloatingPanel[] = [
  {
    id: "philosophy",
    label: "Philosophy",
    href: "#canon",
    image: "/images/panel-philosophy.webp",
    fallbackImage: "/images/panel-philosophy.jpg",
    alt: "Minimalist sepia architectural monoliths and dark sphere representing Philosophy",
    subtitle: "The Canon — 9 frameworks",
    featuredCanonId: "architecture-of-reality",
    depth: 1.05,
    className: "left-[5.5%] top-[13.5%] w-[19.5vw] max-w-[260px] min-w-[165px]",
    tiltStyle: "rotateY(18deg) rotateX(4deg) rotateZ(-1deg)",
  },
  {
    id: "literature",
    label: "Literature",
    href: "#essays",
    image: "/images/panel-literature.webp",
    fallbackImage: "/images/panel-literature.jpg",
    alt: "Antique hardcover books beside faded archival manuscript representing Literature",
    subtitle: "Essays & scripts",
    depth: 1.25,
    className: "left-[2.5%] top-[40%] w-[18.5vw] max-w-[242px] min-w-[155px]",
    tiltStyle: "rotateY(22deg) rotateX(-2deg) rotateZ(0.8deg)",
  },
  {
    id: "poetry",
    label: "Poetry",
    href: "#poetry",
    image: "/images/panel-poetry.webp",
    fallbackImage: "/images/panel-poetry.jpg",
    alt: "Minimalist sumi ink brushstroke and dark sun on warm parchment representing Poetry",
    subtitle: "Verse & core ideas",
    depth: 0.9,
    className: "right-[11.5%] top-[14.5%] w-[18vw] max-w-[236px] min-w-[150px]",
    tiltStyle: "rotateY(-20deg) rotateX(5deg) rotateZ(1deg)",
  },
  {
    id: "technology",
    label: "Technology",
    href: "#projects",
    image: "/images/panel-technology.webp",
    fallbackImage: "/images/panel-technology.jpg",
    alt: "Obsidian blueprint wireframe sphere with orbital rings representing Technology",
    subtitle: "Local-first tools",
    depth: 1.15,
    className: "right-[3%] top-[38.5%] w-[19vw] max-w-[248px] min-w-[155px]",
    tiltStyle: "rotateY(-21deg) rotateX(-1deg) rotateZ(-0.8deg)",
  },
  {
    id: "documentary",
    label: "Documentary",
    href: "#videos",
    image: "/images/panel-documentary.webp",
    fallbackImage: "/images/panel-documentary.jpg",
    alt: "Solitary tree reflecting over calm twilight water representing Documentary",
    subtitle: "Video essays & film",
    depth: 0.85,
    className: "right-[2.5%] bottom-[13%] w-[18.5vw] max-w-[240px] min-w-[150px]",
    tiltStyle: "rotateY(-16deg) rotateX(-4deg) rotateZ(0.6deg)",
  },
];

export const CANON_ENTRIES: ArchiveEntry[] = [
  {
    id: "architecture-of-reality",
    index: "01",
    title: "The Architecture of Reality",
    type: "Documentary Essay",
    status: "Final",
    summary:
      "A foundational documentary essay mapping how raw experience is filtered into perceived structure, narrative order, and practical reality. It establishes the working vocabulary referenced across the rest of the canon.",
    epistemicLabel: "Conceptual synthesis · Open to critique",
    actionLabel: "Open entry",
    href: "#pdf-architecture-of-reality",
    isPlaceholderLink: true,
    details: [
      "Framed as an archival baseline, this essay separates what is directly given to perception from the interpretive scaffolding layered on top of it.",
      "Rather than treating metaphysics as detached speculation, it traces how structural assumptions quietly govern daily attention, speech, and judgment.",
    ],
    keyQuestions: [
      "Where does direct perception end and constructed model begin?",
      "Which inherited frames stay invisible precisely because they feel ordinary?",
      "How does clarifying the baseline change ordinary conduct?",
    ],
  },
  {
    id: "architecture-of-the-observer",
    index: "02",
    title: "The Architecture of the Observer (+ The Four Tiers of Law)",
    type: "Framework",
    status: "Final",
    summary:
      "Examines the observing vantage point alongside four ordered tiers of law—from physical constraint up to lived principle. The framework prevents lower-level reactions from masquerading as higher-order rules.",
    epistemicLabel: "Structural framework · Normative & analytical",
    actionLabel: "Open entry",
    href: "#pdf-architecture-of-the-observer",
    isPlaceholderLink: true,
    details: [
      "By naming the observer before naming the problem, this document treats distortion as a positional error rather than a moral surprise.",
      "The Four Tiers of Law distinguish constraints that cannot be argued away from social conventions, self-authored standards, and momentary impulses.",
    ],
    keyQuestions: [
      "Which tier of law actually governs the claim being made?",
      "When does a personal preference imitate an unbending rule?",
      "How can an observer verify their own bias in real time?",
    ],
  },
  {
    id: "the-who-theory",
    index: "03",
    title: "The Who Theory",
    type: "Framework",
    status: "Final",
    summary:
      "A framework on identity asking who acts, who speaks, and who justifies after the fact. It decomposes the assumed singular self into observable roles that appear across time and pressure.",
    epistemicLabel: "Theoretical model · Working vocabulary",
    actionLabel: "Open entry",
    href: "#pdf-the-who-theory",
    isPlaceholderLink: true,
    details: [
      "Most inconsistency in daily life comes from treating several distinct internal modes as one continuous narrator.",
      "The Who Theory offers a concise audit for spotting when habit, image-management, fear, or deliberate intention is holding the pen.",
    ],
    keyQuestions: [
      "Who made the promise, and who is expected to pay its cost?",
      "Which identity claims survive without an audience?",
    ],
  },
  {
    id: "the-paradox-of-proof",
    index: "04",
    title: "The Paradox of Proof",
    type: "Framework",
    status: "Final",
    summary:
      "Investigates why demanding absolute certainty before action stalls honest inquiry, while lowering standards invites self-deception. Proposes proportional evidence rules suited to finite time and real stakes.",
    epistemicLabel: "Epistemic framework · Final draft",
    actionLabel: "Open entry",
    href: "#pdf-the-paradox-of-proof",
    isPlaceholderLink: true,
    details: [
      "Every proof depends on prior boundaries—what counts as admissible, what counts as noise, and what risk follows from delay.",
      "This framework maps how rigorous doubt turns into practical paralysis unless paired with explicit thresholds for revision.",
    ],
    keyQuestions: [
      "What evidence would actually falsify this belief?",
      "Is the demand for proof clarifying truth or postponing responsibility?",
    ],
  },
  {
    id: "intention",
    index: "05",
    title: "Intention",
    type: "Framework",
    status: "Final",
    summary:
      "Separates stated purpose, hidden incentive, and observable effort. Intention is evaluated not as a private feeling, but as a directional commitment tested when convenient excuses appear.",
    epistemicLabel: "Applied ethics framework · Final",
    actionLabel: "Open entry",
    href: "#pdf-intention",
    isPlaceholderLink: true,
    details: [
      "Human judgment routinely confuses warm emotional phrasing with aligned direction.",
      "The framework reduces intention to inspectable trade-offs: what you repeat, what you surrender, and what you protect when unobserved.",
    ],
    keyQuestions: [
      "What does the pattern of allocation reveal regardless of speech?",
      "How does an intention stay intact once friction arrives?",
    ],
  },
  {
    id: "the-system-of-merit",
    index: "06",
    title: "The System of Merit",
    type: "Framework",
    status: "Final",
    summary:
      "Outlines a grounded account of merit built on verified contribution, durable capability, and proportion—distinguishing genuine excellence from visibility, noise, or borrowed status.",
    epistemicLabel: "Analytical framework · Final",
    actionLabel: "Open entry",
    href: "#pdf-the-system-of-merit",
    isPlaceholderLink: true,
    details: [
      "Without explicit criteria, merit collapses into popularity, loudness, or credential worship.",
      "This document clarifies how to judge work cleanly, reward steady rigor, and avoid confusing momentum with quality.",
    ],
    keyQuestions: [
      "What remains valuable when attention moves away?",
      "Which signals track real competence versus surface presentation?",
    ],
  },
  {
    id: "architecture-of-the-unseen",
    index: "07",
    title: "The Architecture of the Unseen",
    type: "Boundary Document",
    status: "Final",
    summary:
      "A deliberate boundary document marking the edge where structured observation stops and disciplined restraint begins. Defines what the canon declines to claim without sufficient grounding.",
    epistemicLabel: "Boundary document · Explicit limits",
    actionLabel: "Open entry",
    href: "#pdf-architecture-of-the-unseen",
    isPlaceholderLink: true,
    details: [
      "A credible archive needs walls as much as rooms—explicitly stating where speculation begins prevents drift into overclaim.",
      "This text guards intellectual honesty by holding space for the unmeasured without inventing neat answers for it.",
    ],
    keyQuestions: [
      "Which questions remain structurally outside present measurement?",
      "How do we speak with humility without slipping into vagueness?",
    ],
  },
  {
    id: "multidimensional-will-to-power",
    index: "08",
    title: "The Multidimensional Will to Power",
    type: "Framework",
    status: "In expansion",
    summary:
      "Revisits agency and self-overcoming across distinct dimensions—attention, restraint, creation, and endurance—rather than treating power strictly as dominance over others.",
    epistemicLabel: "Active draft · Expanding sections",
    actionLabel: "Open entry",
    href: "#pdf-multidimensional-will-to-power",
    isPlaceholderLink: true,
    details: [
      "Currently in expansion to document how internal sovereignty differs from external control or spectacle.",
      "Future revisions will integrate cross-references with Intention and The Who Theory.",
    ],
    keyQuestions: [
      "When does power show up as restraint rather than assertion?",
      "Which dimensions grow together and which cannibalize each other?",
    ],
  },
  {
    id: "dmn-tpn-framework",
    index: "09",
    title: "DMN / TPN Framework",
    type: "Framework",
    status: "In expansion",
    summary:
      "Translates the tension between default-mode self-narration and task-positive engagement into an everyday attention protocol. Still expanding through lived trials and clearer literature boundaries.",
    epistemicLabel: "Cross-disciplinary working note · In expansion",
    actionLabel: "Open entry",
    href: "#pdf-dmn-tpn-framework",
    isPlaceholderLink: true,
    details: [
      "Explores how rumination, identity looping, and focused execution compete for finite cognitive bandwidth.",
      "Maintains strict distinction between established neuroscience terminology and practical personal heuristics derived from it.",
    ],
    keyQuestions: [
      "What daily cues reliably break unproductive self-referential loops?",
      "Where should reflective narration remain protected instead of suppressed?",
    ],
  },
];

export const ESSAYS_ENTRIES: ArchiveEntry[] = [
  {
    id: "boundaries-before-judgment",
    title: "Boundaries Before Judgment",
    type: "Applied Essay",
    status: "Final",
    summary:
      "Why verdicts issued before defining scope almost always turn unfair or incoherent. Walks through a short pre-judgment checklist that protects clarity during disagreement.",
    actionLabel: "Read draft note",
    href: "#pdf-boundaries-before-judgment",
    isPlaceholderLink: true,
    epistemicLabel: "Applied essay · Archival draft",
    details: [
      "Applies The Paradox of Proof and The Architecture of the Observer to everyday evaluation.",
      "Demonstrates how naming the boundary first lowers defensiveness and clarifies what is actually in dispute.",
    ],
  },
  {
    id: "why-winter-feels-like-a-wolf",
    title: "Why Winter Feels Like a Wolf",
    type: "Literary Essay",
    status: "Final",
    summary:
      "A reflective essay on seasonal stillness, attention narrowing, and how cold silence strips away distraction until only essential instincts remain visible.",
    actionLabel: "Read draft note",
    href: "#pdf-why-winter-feels-like-a-wolf",
    isPlaceholderLink: true,
    epistemicLabel: "Reflective prose · Metaphor & observation",
    details: [
      "Written from an atmospheric register rather than formal taxonomy—bridging documentary mood and poetic image.",
    ],
  },
  {
    id: "secret-architecture-of-your-mind-essay",
    title: "The Secret Architecture of Your Mind",
    type: "Essay & Script",
    status: "Published",
    summary:
      "Traces the quiet loops running beneath conscious choices—attention defaults, identity scripts, and unexamined feedback—and turns them into a legible mental map.",
    actionLabel: "Open script note",
    href: "#videos",
    epistemicLabel: "Applied synthesis · Paired with video essay",
    details: [
      "Serves as both a standalone written piece and the oral script behind the corresponding video essay on The Sakib Mind.",
    ],
  },
  {
    id: "self-transformation-part-1",
    title: "Self-Transformation — Part 1: Stripping the Noise",
    type: "Video Script",
    status: "Published",
    summary:
      "First script in a three-part series on change. Focuses on clearing false baselines, inherited habits, and loud promises before attempting to rebuild.",
    actionLabel: "View in Videos",
    href: "#videos",
    epistemicLabel: "Oral-first script · Series 1 of 3",
  },
  {
    id: "self-transformation-part-2",
    title: "Self-Transformation — Part 2: Architecture of Repetition",
    type: "Video Script",
    status: "Published",
    summary:
      "Examines how daily conduct hardens into character. Translates abstract intention into small, repeatable structural cues that hold under ordinary fatigue.",
    actionLabel: "View in Videos",
    href: "#videos",
    epistemicLabel: "Oral-first script · Series 2 of 3",
  },
  {
    id: "self-transformation-part-3",
    title: "Self-Transformation — Part 3: Carrying Weight Quietly",
    type: "Video Script",
    status: "Published",
    summary:
      "Closes the trilogy by examining durability without performance—continuing steady work after novelty fades and external applause stays silent.",
    actionLabel: "View in Videos",
    href: "#videos",
    epistemicLabel: "Oral-first script · Series 3 of 3",
  },
];

export const POETRY_ENTRIES: PoemEntry[] = [
  {
    id: "poem-boundary-line",
    index: "I",
    title: "Before the Name",
    type: "Poem",
    status: "Placeholder text",
    summary:
      "Built around the hesitation between seeing a thing plainly and forcing it into an old label. Mirrors the boundary discipline inside The Architecture of the Unseen.",
    stanzas: [
      [
        "Hold the room before you call it dark,",
        "let the lantern settle on the sill—",
        "half the weight we swear belongs to night",
        "is only dust that learned to stand too still.",
      ],
      [
        "Every line we draw to keep us safe",
        "quietly decides what we can see;",
        "name the edge before you pass the word,",
        "leave a margin where the fact runs free.",
      ],
    ],
    note: "Archive placeholder poem — replace with Sakib's finalized manuscript text.",
  },
  {
    id: "poem-still-river",
    index: "II",
    title: "Salt on the Ledger",
    type: "Poem",
    status: "Placeholder text",
    summary:
      "Centers on quiet effort carried without witnesses—the difference between what is recorded for display and what actually shapes a person.",
    stanzas: [
      [
        "Keep the morning small enough to hold,",
        "do not trade the hour for a sound;",
        "roots refuse the lantern of the street,",
        "yet they anchor everything unbound.",
      ],
      [
        "When the cheering folds into the dust,",
        "only steady timber takes the strain—",
        "write your promise where the paper keeps",
        "nothing louder than the falling rain.",
      ],
    ],
    note: "Archive placeholder poem — replace with Sakib's finalized manuscript text.",
  },
  {
    id: "poem-winter-lantern",
    index: "III",
    title: "Quiet Geometry",
    type: "Poem",
    status: "Placeholder text",
    summary:
      "Explores winter solitude as an instrument of proportion rather than grief—when excess chatter disappears, the true distance between thoughts becomes audible.",
    stanzas: [
      [
        "In the narrow quiet of the frost,",
        "borrowed voices lose their heavy coat;",
        "what remains is neither soft nor cruel—",
        "only rhythm, breath, and single note.",
      ],
    ],
    note: "Archive placeholder poem — replace with Sakib's finalized manuscript text.",
  },
];

export const VIDEO_ENTRIES: ArchiveEntry[] = [
  {
    id: "video-self-transformation",
    title: "Self-Transformation Series (Parts 1–3)",
    type: "Video Essay Series",
    status: "Published",
    summary:
      "A three-part spoken-essay sequence moving from clearing noise, to building durable daily repetition, to sustaining quiet effort without theatrical motivation.",
    actionLabel: "Watch on The Sakib Mind",
    href: "https://www.youtube.com/@TheSakibMind",
    isPlaceholderLink: true,
    details: [
      "Part 1: Stripping the Noise — dismantling borrowed defaults before redesigning habits.",
      "Part 2: Architecture of Repetition — translating intention into low-friction daily structure.",
      "Part 3: Carrying Weight Quietly — keeping discipline steady without applause.",
    ],
  },
  {
    id: "video-secret-architecture",
    title: "The Secret Architecture of Your Mind",
    type: "Video Essay",
    status: "Published",
    summary:
      "A visual video essay walking through invisible attention loops, self-referential narration, and practical ways to step outside automatic mental scripts.",
    actionLabel: "Watch on The Sakib Mind",
    href: "https://www.youtube.com/@TheSakibMind",
    isPlaceholderLink: true,
  },
  {
    id: "video-golden-children",
    title: "Golden Children",
    type: "Documentary",
    status: "In production",
    summary:
      "A quiet documentary study shaped by observational pacing and restraint—looking closely at expectation, youth, and the unspoken weight carried beneath achievement.",
    actionLabel: "Documentary dossier",
    href: "#contact",
    isPlaceholderLink: true,
    epistemicLabel: "Documentary film · Observational form",
    details: [
      "Placeholder overview for Sakib's documentary piece. Replace href with final video or screening URL when released.",
    ],
  },
];

export const PROJECT_ENTRIES: ArchiveEntry[] = [
  {
    id: "sakib-video-studio",
    title: "Sakib Video Studio",
    type: "Local-First Web Tool",
    status: "Active",
    summary:
      "A local-first browser video editor built for both phone and desktop—requiring no account and no file upload. Designed for independent essayists and researchers handling editing, audio, captions, and export directly on-device.",
    actionLabel: "Inspect tool overview",
    href: "#contact",
    isPlaceholderLink: true,
    epistemicLabel: "Independent software · Built for the workflow",
    details: [
      "Runs entirely in the browser with local processing so source footage never leaves the creator's device.",
      "Built for mobile-first realities: edit timelines, balance voice-over audio, draft captions, and export cleanly on either phone or desktop.",
      "No account wall, no cloud queue, no subscription dependency.",
    ],
    keyQuestions: [
      "Editing · Trim, sequence, and pace spoken essays directly in the browser",
      "Audio · Clean oral-first voice tracks without desktop bloat",
      "Captions · Accurate readable subtitles tailored to mobile screens",
      "Export · Direct local rendering with zero server upload",
    ],
  },
];

export const SKILLS_LIST = [
  {
    group: "Research & Theory",
    items: "Framework architecture, boundary mapping, conceptual synthesis, epistemic review",
  },
  {
    group: "Writing",
    items: "Philosophical essays, video scripts, documentary narration, poetry",
  },
  {
    group: "Production",
    items: "Oral-first drafting, audio pacing, visual direction, video editing",
  },
  {
    group: "Tool-building",
    items: "Local-first web utilities, browser media workflows, archival interfaces",
  },
  {
    group: "AI Orchestration",
    items: "Structured prompting, multi-step drafting verification, boundary auditing",
  },
  {
    group: "Languages",
    items: "English & Bangla",
  },
];

export const EPISTEMIC_LABELS = [
  {
    tag: "Final",
    meaning: "Current baseline complete and coherent enough to cite; still open to principled critique.",
  },
  {
    tag: "In expansion",
    meaning: "Core structure exists, with sections actively being tested, refined, or cross-linked.",
  },
  {
    tag: "Boundary Document",
    meaning: "Marks where observation stops and refuses to invent certainty beyond available proof.",
  },
  {
    tag: "Oral-first",
    meaning: "Drafted by speaking raw thought aloud first, trimming edges, then compiling into prose.",
  },
];
