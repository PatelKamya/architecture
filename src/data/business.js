// Single source of business content. Colours/fonts live in src/index.css (@theme).
//
// VERIFY BEFORE LAUNCH: anything below that is empty ('' or []) is hidden on the site
// until real Ankura Architects details are added. Nothing here is invented fact.
export const business = {
  name: 'Ankura Architects',
  type: 'Architecture & Interior Design Studio',
  description:
    'An architecture and interior design studio creating contextual, considered spaces — homes, workplaces, hospitality interiors and facades.',

  // ── Hero (unchanged — part of the scroll-video hero) ──────────────────────
  hero: {
    label: 'Architecture · Interiors · Landscape',
    heading: 'Homes that begin with light.',
    description:
      'We design residences and spaces that open to their landscape, age beautifully and feel effortless to live in.',
    primaryCta: { label: 'Book a consultation', href: '#consultation' },
    secondaryCta: { label: 'View our projects', href: '#projects' },
    scrollIndicator: 'Scroll to walk through',
  },

  video: {
    mp4: '/videos/hero-animation.mp4',
    webm: '/videos/hero-animation.webm',
    poster: '/images/video-poster.webp',
    mobilePoster: '/images/video-poster-mobile.webp',
    description:
      'A camera glides over a white modernist villa with palms and a pool, then passes through floor-to-ceiling glass into a warmly lit living room.',
    desktopObjectPosition: '50% 50%',
    mobileObjectPosition: '50% 50%',
  },
  // ──────────────────────────────────────────────────────────────────────────

  about: {
    label: 'The studio',
    statement:
      'Architecture that grows from its place — shaped by light, material and the way people live and work.',
    intro:
      'Ankura Architects is an architecture and interior design studio. We treat every project as a dialogue between site, client and craft, resolving the plan, the facade and the smallest interior detail as one continuous idea.',
    principles: [
      {
        title: 'Rooted in context',
        text: 'Climate, orientation, views and neighbours shape the first sketch — so each building belongs where it stands.',
      },
      {
        title: 'Resolved in detail',
        text: 'Joinery, junctions and light are designed with the same care as the overall form.',
      },
    ],
    images: {
      main: {
        name: 'courtyard-house',
        alt: 'Board-formed concrete and timber house wrapped around a reflecting pool and Japanese maple at golden hour.',
      },
      secondary: {
        name: 'studio',
        alt: 'Architecture studio interior with drawings pinned to a fluted oak wall, material samples on shelves and a team at work.',
      },
    },
  },

  sections: {
    services: {
      label: 'Expertise',
      title: 'Six disciplines, one way of thinking.',
      intro: 'From a single interior to a complete building and its facade, every commission is led with the same attention to context, use and material.',
    },
    projects: {
      label: 'Selected projects',
      title: 'Spaces shaped with intent.',
      intro: 'A selection of residential, commercial and hospitality work. Open a project to see its concept, views and details.',
    },
    approach: {
      label: 'Design philosophy',
      title: 'Design is a balance of place, purpose and material.',
    },
    process: {
      label: 'Process',
      title: 'A clear path from first conversation to finished space.',
    },
    why: {
      label: 'Why Ankura Architects',
      title: 'Careful thinking, at every scale.',
      intro: 'We stay close to every decision — from the master plan to the last junction of stone and timber.',
      image: {
        name: 'atrium',
        alt: 'Daylit atrium with timber-clad arches, a sculptural spiral stair and planted gardens beneath a glazed roof.',
      },
    },
    testimonials: { label: 'Client words', title: 'In their words.' },
    enquiry: {
      label: 'Project enquiry',
      title: "Let's Create Something Meaningful.",
      intro: 'Tell us a little about your site, your plans and your timeline. The more we know, the more useful our first conversation will be.',
    },
  },

  // Enquiry form options. Budget ranges are in INR — change the currency/ranges if needed.
  enquiry: {
    projectTypes: [
      'Residential architecture',
      'Commercial architecture',
      'Hospitality design',
      'Interior design',
      'Office space',
      'Facade design',
      'Other',
    ],
    budgets: ['Under ₹50 lakh', '₹50 lakh – ₹1 crore', '₹1 – 3 crore', '₹3 crore +', 'Not sure yet'],
    timelines: ['As soon as possible', 'Within 3 months', '3 – 6 months', '6 – 12 months', 'More than a year', 'Flexible'],
  },

  // Fill these in with verified details. Empty values are hidden everywhere.
  contact: {
    email: '', //            e.g. 'studio@yourdomain.com' — also the fallback target for the enquiry form
    phone: '', //            display format, e.g. '+91 98xxx xxxxx'
    phoneHref: '', //        e.g. 'tel:+9198xxxxxxxx'
    whatsapp: '', //         international number, digits only, e.g. '9198xxxxxxxx'
    address: [], //          e.g. ['Street, Building', 'City, PIN']
    hours: [], //            e.g. [{ days: 'Monday – Saturday', time: '10:00 – 19:00' }]
    mapLink: '', //          Google Maps share link
    mapEmbedUrl: '', //      Google Maps "Embed a map" src URL
  },

  // { name: 'Instagram', href: 'https://instagram.com/yourhandle', icon: 'instagram' }
  // icons: instagram | linkedin | pinterest | facebook | youtube
  social: [],
};
