export const HERO = {
  name: "Aman Bansal",
  tagline: "Flutter Dev · UI/UX Designer · ML/DL · Photographer",
  ctaPrimary: { label: "View Projects", target: "projects" },
  ctaSecondary: { label: "Contact", target: "contact" },
};

export const SKILLS = [
  {
    key: "flutter",
    title: "Flutter",
    items: [
      { name: "Dart", level: 85 },
      { name: "Riverpod/Bloc", level: 78 },
      { name: "Firebase", level: 80 },
      { name: "Animations", level: 72 },
      { name: "CI/CD", level: 65 },
    ],
    notes:
      "Building performant cross-platform apps with clean architecture, theming, and pixel-perfect UI.",
  },
  {
    key: "uiux",
    title: "UI/UX",
    items: [
      { name: "Wireframing", level: 88 },
      { name: "Figma", level: 86 },
      { name: "Design Systems", level: 82 },
      { name: "Prototyping", level: 80 },
      { name: "Usability", level: 78 },
    ],
    notes:
      "Human-centered design with accessible color systems, micro-interactions, and component libraries.",
  },
  {
    key: "ml",
    title: "ML/DL",
    items: [
      { name: "Python", level: 82 },
      { name: "PyTorch/TensorFlow", level: 74 },
      { name: "Computer Vision", level: 76 },
      { name: "NLP", level: 65 },
      { name: "MLOps", level: 58 },
    ],
    notes:
      "End-to-end experimentation, data handling, and deploying models as APIs/edge experiences.",
  },
  {
    key: "photo",
    title: "Photography",
    items: [
      { name: "Portrait", level: 70 },
      { name: "Street", level: 75 },
      { name: "Product", level: 62 },
      { name: "Color Grading", level: 68 },
      { name: "Lightroom", level: 78 },
    ],
    notes:
      "Exploring light, texture and form. Minimal post-processing and strong composition.",
  },
];

export const PROJECTS = [
  {
    id: "p1",
    title: "TrackFit — Fitness Companion (Flutter)",
    summary:
      "Cross-platform fitness tracker with workout plans, progress charts, offline-first sync.",
    tags: ["Flutter", "Firebase", "Riverpod"],
    color: "var(--color-mid-purple)",
    details:
      "Built modular architecture with Riverpod, adaptive theming, and health data integrations.",
  },
  {
    id: "p2",
    title: "CityEats — Food Discovery (UX Case Study)",
    summary:
      "Research-driven mobile experience to discover local eats with dietary filters.",
    tags: ["UX Research", "UI Design", "Prototype"],
    color: "var(--color-mid-pink)",
    details:
      "End-to-end study: interviews, personas, flows, high-fidelity prototypes, and usability tests.",
  },
  {
    id: "p3",
    title: "VisionGuard — PPE Detection (DL)",
    summary:
      "Real-time object detection to ensure safety compliance on factory floors.",
    tags: ["PyTorch", "Computer Vision", "Edge"],
    color: "var(--color-dark-blue)",
    details:
      "YOLO-based model optimized for edge devices with a FastAPI inference service.",
  },
  {
    id: "p4",
    title: "Palette — Minimal Photo Portfolio",
    summary:
      "A responsive, distraction-free gallery with color-aware backgrounds.",
    tags: ["Photography", "Next Gen UI", "Performance"],
    color: "var(--color-grey)",
    details:
      "Focus on composition and speed with lazy-loading, keyboard nav and crisp rendering.",
  },
];

export const GALLERY = [
  { id: "g1", title: "Urban Contrast", tone: "#2d2d2d" },
  { id: "g2", title: "Soft Light", tone: "#3a003a" },
  { id: "g3", title: "Neon Nights", tone: "#1f0033" },
  { id: "g4", title: "Muted Tones", tone: "#303030" },
  { id: "g5", title: "Golden Hour", tone: "#3b2a1f" },
  { id: "g6", title: "Silhouettes", tone: "#111111" },
];