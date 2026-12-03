// Story beats laid over the scroll-scrubbed video. Ranges are 0–1 scroll progress:
// fade in start→peakStart, hold until peakEnd, fade out peakEnd→end.
// position: 'left' | 'right' | 'center' (desktop; mobile always sits at the bottom).
// Optional fields: label, stat { value, label }, cta { label, href }.
// The stage with `hero: true` renders business.hero (h1 + both CTAs).
export const videoStages = [
  {
    id: 'hero',
    hero: true,
    start: 0,
    peakStart: 0,
    peakEnd: 0.06,
    end: 0.13,
    position: 'left',
  },
  {
    id: 'site',
    start: 0.14,
    peakStart: 0.19,
    peakEnd: 0.29,
    end: 0.34,
    label: '01 — Site',
    heading: 'It starts with the land.',
    description:
      'Before we draw a line we study sun paths, views, breezes and neighbours — so the house sits where it wants to be.',
    position: 'left',
  },
  {
    id: 'threshold',
    start: 0.36,
    peakStart: 0.41,
    peakEnd: 0.51,
    end: 0.56,
    label: '02 — Threshold',
    heading: 'Landscape and building, designed as one.',
    description:
      'Gardens, pools and terraces are planned with the architecture, framing every arrival and softening every edge.',
    stat: { value: '60%', label: 'of our projects include landscape design' },
    position: 'right',
  },
  {
    id: 'glass',
    start: 0.58,
    peakStart: 0.63,
    peakEnd: 0.73,
    end: 0.78,
    label: '03 — Openness',
    heading: 'Walls of glass that simply disappear.',
    description:
      'Slim-frame glazing and deep overhangs bring the outside in while keeping summer heat out.',
    position: 'left',
  },
  {
    id: 'interior',
    start: 0.8,
    peakStart: 0.85,
    peakEnd: 1,
    end: 1,
    label: '04 — Interior',
    heading: 'Interiors with quiet intent.',
    description:
      'Concealed light, honest materials and furniture placed for conversation. Every room designed down to the last joint.',
    cta: { label: 'Start your project', href: '#consultation' },
    position: 'left',
  },
];
