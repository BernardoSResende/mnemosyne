/**
 * Single source of truth for the seven chapters: used by the menu carousel and,
 * later, by each chapter page for its own title, font and colors.
 * `id` must match the route path under `/chapter/`.
 */
export interface Chapter {
  id: string;
  title: string;
  description: string;
  actionText: string;
  titleFont: string;
  imageUrl: string;
  primaryColor: string;
  secondaryColor: string;
}

export const CHAPTERS: readonly Chapter[] = [
  {
    id: 'odyssey',
    title: 'I. ODYSSEY',
    description: 'Embark in my international internship experience in Germany.',
    actionText: 'SAIL',
    titleFont: '"Quintessential",serif',
    imageUrl: 'Odyssey.webp',
    primaryColor: '#2A9D8F',
    secondaryColor: '#264653',
  },
  {
    id: 'oceanus',
    title: 'II. OCEANUS',
    description: 'See the world (or a tiny part of it) through my lens',
    actionText: 'EXPLORE',
    titleFont: '"Fontdiner Swanky", serif',
    imageUrl: 'Oceanus.webp',
    primaryColor: '#E07A5F',
    secondaryColor: '#F4F1DE',
  },
  {
    id: 'daedalus',
    title: 'III. DAEDALUS',
    description: 'Creativity is a big part of my life. These are some of my projects.',
    actionText: 'FORGE',
    titleFont: '"Special Elite", system-ui',
    imageUrl: 'Daedalus.webp',
    primaryColor: '#FAAE7B',
    secondaryColor: '#432371',
  },
  {
    id: 'talos',
    title: 'IV. TALOS',
    description: 'Software is the foundation of our world. Here are some of my contributions.',
    actionText: 'BUILD',
    titleFont: '"Girassol", serif',
    imageUrl: 'Talos.webp',
    primaryColor: '#F9A8BB',
    secondaryColor: '#1A1265',
  },
  {
    id: 'elysium',
    title: 'V. ELYSIUM',
    description: 'Art is peace in amidst chaos. These are a few of my favorite works.',
    actionText: 'CLEANSE',
    titleFont: '"Eagle Lake", serif',
    imageUrl: 'Elysium.webp',
    primaryColor: '#B5BEDD',
    secondaryColor: '#470B24',
  },
  {
    id: 'kairos',
    title: 'VI. KAIROS',
    description: 'The only thing we really have is the present. This is my current endeavor.',
    actionText: 'DIVE',
    titleFont: '"Faculty Glyphic", serif',
    imageUrl: 'Kairos.webp',
    primaryColor: '#F6E3E5',
    secondaryColor: '#213F95',
  },
  {
    id: 'prometheus',
    title: 'VII. PROMETHEUS',
    description:
      "Futureseeing is a fool's game, but goals keep us moving. Here's where I'm headed.",
    actionText: 'IGNITE',
    titleFont: '"Rye", system-ui',
    imageUrl: 'Prometheus.webp',
    primaryColor: '#E30B5C',
    secondaryColor: '#2E1E1F',
  },
];
