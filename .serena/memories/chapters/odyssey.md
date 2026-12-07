# Odyssey — Fraunhofer IPT (built)

- Files: `chapters/odyssey/odyssey.{ts,html,scss}`, `odyssey.content.ts` (5 slides), `odyssey.stripes.ts` (intro geometry); photos `public/chapters/odyssey/0[1-5]-*.webp`.
- Intro: code recreation of the user's Gemini video — 6 tapered white stripes (quadratic Bezier centre lines → generated outline paths in a 1600x900 viewBox, `xMidYMid slice`), drawn via masked stroke-dash (dasharray/offset = precomputed length set inline; keyframes only `to { stroke-dashoffset: 0 }`, no CSS vars in keyframes). User tuning: each stripe slow (2.1s), starts staggered 0.1–0.9s out of order — "roughly together, not simultaneous, not one at a time". Then stripes recede to 0.14 opacity at 3.2s; content rises at 3.5s.
- Desktop: title + subtitle ("Software engineer at Fraunhofer IPT · 2024–2025"), photo carousel left + card right on ONE index, both bob half a cycle apart; arrows/dots/counter below; ←/→ keys; swipe.
- Phones: `.stage { display: contents }` so order is heading → photo → card → arrows.
- Slides: role (career/life impact) · docs-as-code (−75% onboarding) · C++ engine (~92% faster) · regression-testing engine · global team (English, cross-cultural). Text derived from the user's LinkedIn description; user approved the wording.
- Known caveats told to the user: photo 04 shows a Fraunhofer IME sign (not IPT); photo 03 notebook looks like quantum-mechanics notes.
