/**
 * The Odyssey intro: curved white stripes that sweep from the left edge up to the top-right
 * corner, drawn in one after another. Geometry lives in a 1600x900 viewBox; each stripe is a
 * quadratic Bezier centre line that tapers from `w0` (start) to `w1` (end) and runs off-canvas
 * at both ends so the SVG can be cropped to any screen shape.
 */
type Point = readonly [number, number];

interface StripeSpec {
  p0: Point;
  p1: Point;
  p2: Point;
  w0: number;
  w1: number;
  /** When this stripe starts drawing, in seconds. */
  delay: number;
}

export interface Stripe {
  /** Filled, tapered outline of the stripe. */
  shape: string;
  /** Centre line, stroked inside a mask to draw the stripe in. */
  centre: string;
  /** Centre-line length in viewBox units (used for the stroke dash). */
  length: number;
  /** Mask stroke width: wide enough to cover the stripe everywhere. */
  maskWidth: number;
  delay: number;
}

// Start times are staggered but close together and out of order, so the stripes arrive
// roughly at once without moving in lockstep. Each draws over $stripe-draw (odyssey.scss).
const SPECS: readonly StripeSpec[] = [
  { p0: [-100, 300], p1: [800, 290], p2: [1380, -40], w0: 26, w1: 6, delay: 0.3 },
  { p0: [-100, 500], p1: [850, 450], p2: [1560, -40], w0: 48, w1: 8, delay: 0.1 },
  { p0: [-60, 990], p1: [800, 650], p2: [1680, 130], w0: 80, w1: 8, delay: 0.55 },
  { p0: [-100, 760], p1: [850, 560], p2: [1680, 20], w0: 120, w1: 12, delay: 0.2 },
  { p0: [-100, 900], p1: [820, 610], p2: [1680, 80], w0: 30, w1: 5, delay: 0.9 },
  { p0: [330, 990], p1: [1000, 650], p2: [1680, 230], w0: 60, w1: 6, delay: 0.7 },
];

const SAMPLES = 48;
const r = (n: number) => Math.round(n * 10) / 10;

function point(s: StripeSpec, t: number): Point {
  const u = 1 - t;
  return [
    u * u * s.p0[0] + 2 * u * t * s.p1[0] + t * t * s.p2[0],
    u * u * s.p0[1] + 2 * u * t * s.p1[1] + t * t * s.p2[1],
  ];
}

function tangent(s: StripeSpec, t: number): Point {
  const dx = 2 * (1 - t) * (s.p1[0] - s.p0[0]) + 2 * t * (s.p2[0] - s.p1[0]);
  const dy = 2 * (1 - t) * (s.p1[1] - s.p0[1]) + 2 * t * (s.p2[1] - s.p1[1]);
  const len = Math.hypot(dx, dy) || 1;
  return [dx / len, dy / len];
}

function build(s: StripeSpec): Stripe {
  const left: string[] = [];
  const right: string[] = [];
  let length = 0;
  let prev = point(s, 0);
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const [x, y] = point(s, t);
    const [tx, ty] = tangent(s, t);
    const half = (s.w0 + (s.w1 - s.w0) * Math.pow(t, 0.8)) / 2;
    left.push(`${r(x - ty * half)} ${r(y + tx * half)}`);
    right.push(`${r(x + ty * half)} ${r(y - tx * half)}`);
    length += Math.hypot(x - prev[0], y - prev[1]);
    prev = [x, y];
  }
  return {
    shape: `M${left.join('L')}L${right.reverse().join('L')}Z`,
    centre: `M${s.p0.join(' ')}Q${s.p1.join(' ')} ${s.p2.join(' ')}`,
    length: Math.ceil(length),
    maskWidth: s.w0 + 40,
    delay: s.delay,
  };
}

export const STRIPES: readonly Stripe[] = SPECS.map(build);
