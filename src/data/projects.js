// ─────────────────────────────────────────────────────────────────────────────
// DRAFT — REPLACE BEFORE PUBLISHING
// Titles are descriptive working titles and the text only describes what is
// visible in the supplied photographs. Replace with Ankura Architects' verified
// project names, locations, briefs and approved photography.
// Empty fields (e.g. location) are hidden on the site.
// ─────────────────────────────────────────────────────────────────────────────
//
// cover.orientation: 'landscape' | 'portrait' — drives the asymmetric grid.
// images: shown in the project presentation; `view` labels interior / exterior.
export const projects = [
  {
    slug: 'courtyard-residence',
    title: 'Courtyard Residence',
    category: 'Residential',
    type: 'Private residence',
    location: '',
    cover: { name: 'courtyard-house', orientation: 'landscape' },
    overview:
      'A two-storey home of board-formed concrete and timber, arranged around a central reflecting pool and a single Japanese maple.',
    concept:
      'Living spaces open fully onto the courtyard through sliding glass walls, while a timber-screened upper floor filters light and privacy. Water, stone and planting draw the landscape into the heart of the plan.',
    images: [
      {
        name: 'courtyard-house',
        view: 'Exterior',
        alt: 'Concrete and timber house around a reflecting pool with stepping stones, ferns and a Japanese maple at golden hour.',
      },
    ],
  },
  {
    slug: 'garden-pavilion-house',
    title: 'Garden Pavilion House',
    category: 'Residential',
    type: 'Private residence & interiors',
    location: '',
    cover: { name: 'garden-house', orientation: 'portrait' },
    overview:
      'A low, single-storey home in travertine and timber, set within a native garden and opened to it by full-height glazing.',
    concept:
      'Deep roof overhangs shade the glass, a timber deck extends the living room outdoors, and a calm interior palette of marble, oak and bouclé carries the warmth of the facade inside.',
    images: [
      {
        name: 'garden-house',
        view: 'Exterior',
        alt: 'Travertine and timber house with floor-to-ceiling windows, a covered entry and a stepping-stone path through native planting.',
      },
      {
        name: 'living-room',
        view: 'Interior',
        alt: 'Living room with a book-matched marble fireplace wall, oak shelving, curved sofas and a sculptural pendant light.',
      },
    ],
  },
  {
    slug: 'terracotta-facade',
    title: 'Terracotta Fin Facade',
    category: 'Facade',
    type: 'Commercial facade',
    location: '',
    cover: { name: 'terracotta-facade', orientation: 'portrait' },
    overview:
      'A commercial facade of vertical terracotta fins held within a weathered steel frame.',
    concept:
      'The fins give the elevation depth and rhythm while shading the glazing behind; their angle and spacing change the facade’s character as the sun moves across it.',
    images: [
      {
        name: 'terracotta-facade',
        view: 'Exterior',
        alt: 'Close view of terracotta fins and weathering-steel frame across several floors of an office building.',
      },
    ],
  },
  {
    slug: 'atrium-workplace',
    title: 'Atrium Workplace',
    category: 'Commercial',
    type: 'Workplace & interiors',
    location: '',
    cover: { name: 'atrium', orientation: 'landscape' },
    overview:
      'A daylit workplace organised around a full-height atrium with timber arches, a spiral stair and indoor gardens.',
    concept:
      'The glazed roof floods the centre of the building with light, while planting, timber and open galleries make circulation a social space. Team studios pair oak, concrete and tall windows for calm, focused work.',
    images: [
      {
        name: 'atrium',
        view: 'Interior — atrium',
        alt: 'Atrium with timber-clad arches, a glazed grid roof, a sculptural spiral stair, seating and planting.',
      },
      {
        name: 'studio',
        view: 'Interior — studio floor',
        alt: 'Open studio with oak tables, a fluted timber wall of drawings, material sample shelves and tall windows.',
      },
    ],
  },
  {
    slug: 'oak-lounge',
    title: 'Oak & Stone Lounge',
    category: 'Hospitality',
    type: 'Hospitality interior',
    location: '',
    cover: { name: 'lounge', orientation: 'portrait' },
    overview:
      'A hospitality lounge and bar beneath oak ceiling beams, with hand-chiselled stone walls and a garden-facing steel window wall.',
    concept:
      'Layered textures — bouclé, travertine, oak and linen — and soft, low-level lighting create an intimate, residential atmosphere for guests.',
    images: [
      {
        name: 'lounge',
        view: 'Interior',
        alt: 'Lounge with oak beams, a stone wall, travertine coffee tables, cream armchairs and a bar beyond.',
      },
      {
        name: 'detail-oak-travertine',
        view: 'Material detail',
        alt: 'Fluted oak joinery meeting travertine with a brushed brass edge and natural linen.',
      },
    ],
  },
];
