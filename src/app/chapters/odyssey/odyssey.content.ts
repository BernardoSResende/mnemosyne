/**
 * Odyssey: software engineering at Fraunhofer IPT.
 * One entry per carousel step: the photo on the left and the card on the right move together.
 * Photos live in `public/chapters/odyssey/`, pre-cropped to 4:3 around their subject.
 */
export interface OdysseySlide {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  kpi?: { value: string; label: string };
  tags?: readonly string[];
  /** `position` is the CSS object-position used when the frame is not 4:3 (phones). */
  image?: { src: string; alt: string; position?: string };
}

export const ODYSSEY_SLIDES: readonly OdysseySlide[] = [
  {
    id: 'role',
    eyebrow: 'Fraunhofer IPT · Aachen, Germany',
    title: 'Software engineer in applied research',
    body:
      'Full-stack software engineering at a German applied-research institute, from Angular ' +
      'front ends and Java Spring Boot services to C++ research tools for milling process ' +
      'simulation. This experience changed my life deeply, both professionally and personally, ' +
      'and for the better.',
    tags: ['Angular', 'Java Spring Boot', 'C++', 'Python'],
    image: {
      src: '/chapters/odyssey/01-ipt-team.webp',
      alt: 'The team in front of the Fraunhofer building',
    },
  },
  {
    id: 'onboarding',
    eyebrow: 'Documentation as code',
    title: 'Onboarding cut from a month to a week',
    body:
      'A 10+ year-old Angular / Spring Boot application had no map. I wrote Sphinx documentation, ' +
      'versioned alongside the source, covering business logic, system architecture and ' +
      'environment setup, so new engineers could take on Jira tickets on their own while the ' +
      'team grew.',
    kpi: { value: '−75%', label: 'onboarding time · 1+ month → 1 week' },
    image: {
      src: '/chapters/odyssey/02-team.webp',
      alt: 'A group selfie with the team at the office',
    },
  },
  {
    id: 'engine',
    eyebrow: 'C++ calculation engine',
    title: 'Six hours of simulation in thirty minutes',
    body:
      'I re-engineered the computational core of a milling-tool simulation tool as a new ' +
      'multithreaded C++ engine, replacing expensive large-matrix computations with algorithmic ' +
      'shortcuts, so researchers can run far more experiment iterations in the same time.',
    kpi: { value: '~92%', label: 'faster simulations · ~6 h → 30 min' },
    image: {
      src: '/chapters/odyssey/03-notebook.webp',
      alt: 'Handwritten maths in a notebook next to a keyboard',
    },
  },
  {
    id: 'regression',
    eyebrow: 'Differential regression testing',
    title: 'Proving the new engine right',
    body:
      'To validate the new method, I built a Python engine that runs identical simulations on the ' +
      'validated branch and the new one, fingerprints every CSV output (thousands of rows × ~100 ' +
      'columns) with content hashes, and runs a git-diff-style comparison only on the files that ' +
      "don't match, pinpointing discrepancies quickly.",
    tags: ['Python', 'Content hashing', 'Diffing'],
    image: {
      src: '/chapters/odyssey/04-fraunhofer-sign.webp',
      alt: 'A Fraunhofer campus sign in the snow at dusk',
    },
  },
  {
    id: 'global-team',
    eyebrow: 'A global team',
    title: 'Engineering across cultures',
    body:
      'I worked day to day in English in a team that brought together people from different ' +
      'countries and backgrounds. Every culture approached problems a little differently, and ' +
      'that mix made our work richer and taught me to communicate clearly with anyone.',
    tags: ['English', 'Cross-cultural teams', 'Collaboration'],
    image: {
      src: '/chapters/odyssey/05-handprints.webp',
      alt: 'Two colleagues smiling with paintbrushes at a handprint painting',
      position: 'center top', // keep both faces in frame
    },
  },
];
