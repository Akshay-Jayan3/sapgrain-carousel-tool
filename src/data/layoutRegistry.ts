import { CarouselCategory, SlideLayoutType, SlideTheme } from "../types/carousel";

export interface LayoutDefinition {
  id: SlideLayoutType;
  name: string;
  category: "opening" | "content" | "turning_point" | "closing";
  description: string;
  defaultTheme: SlideTheme;
  recommendedCategories: CarouselCategory[];
  supportedFields: {
    eyebrow: boolean;
    headline: boolean;
    body: boolean;
    highlight: boolean;
    image: boolean;
    stat: boolean;
    quote: boolean;
    steps: boolean;
    artworkMeta: boolean;
    cta: boolean;
    regional: boolean;
    pillCta?: boolean;
    sticky?: boolean;
  };
}

export const LAYOUT_REGISTRY: LayoutDefinition[] = [
  // ── Opening & Hook Layouts ──────────────────────────────
  {
    id: "bold_typography_hook",
    name: "Bold High-Voltage Hook",
    category: "opening",
    description: "Massive, scroll-stopping chunky typography with contrasting vivid word highlights.",
    defaultTheme: "blueprint",
    recommendedCategories: ["storytelling", "educational", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "hook",
    name: "Editorial Hook & Scrim",
    category: "opening",
    description: "Provocative editorial title with vibrant highlight, subtitle, and portrait imagery.",
    defaultTheme: "light",
    recommendedCategories: ["artist_intro", "storytelling", "educational", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true,
      pillCta: true
    }
  },
  {
    id: "cover_full_image",
    name: "Full-Image Cover",
    category: "opening",
    description: "Full-bleed atmospheric photograph with subtle dark scrim and publication typography.",
    defaultTheme: "dark",
    recommendedCategories: ["product_feature", "artist_intro", "behind_the_scenes"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "cover_editorial_headline",
    name: "Editorial Headline Cover",
    category: "opening",
    description: "Large serif display headline with publication header, subhead, and issue stamp.",
    defaultTheme: "espresso",
    recommendedCategories: ["storytelling", "educational", "promotional"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true
    }
  },
  {
    id: "cover_split",
    name: "Split Image & Headline",
    category: "opening",
    description: "Balanced dual-column cover pairing portrait art photography with bold serif title.",
    defaultTheme: "sand-2",
    recommendedCategories: ["artist_intro", "behind_the_scenes"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true
    }
  },
  {
    id: "cover_minimal_typography",
    name: "Minimal Typographic",
    category: "opening",
    description: "Monastic, high-contrast typography focus with minimal ornamentation.",
    defaultTheme: "light",
    recommendedCategories: ["educational", "storytelling"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true
    }
  },
  {
    id: "cover_numbered",
    name: "Numbered Editorial Opening",
    category: "opening",
    description: "Featured series opening anchored by an oversized Roman or catalog numeral.",
    defaultTheme: "cobalt",
    recommendedCategories: ["educational", "storytelling"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: true,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },

  // ── Development & Content Layouts ──────────────────────────────
  {
    id: "sticky_memo",
    name: "Sticky Note / Studio Memo",
    category: "content",
    description: "Tactile floating yellow Post-it notes on blueprint grid or studio canvas for wild creative ideas.",
    defaultTheme: "blueprint",
    recommendedCategories: ["storytelling", "educational", "behind_the_scenes"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false,
      sticky: true
    }
  },
  {
    id: "electric_quote",
    name: "Electric Pull Quote & Pill CTA",
    category: "content",
    description: "High-impact quote with glowing keyword highlights, curator attribution, and pill action button.",
    defaultTheme: "light",
    recommendedCategories: ["artist_intro", "storytelling", "educational"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: true,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "gallery_floating_card",
    name: "Floating Gallery Card (ASIGN)",
    category: "content",
    description: "Rich dark espresso canvas with floating mobile app/museum placard and exhibition details.",
    defaultTheme: "espresso",
    recommendedCategories: ["educational", "storytelling", "product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: true,
      cta: false,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "text",
    name: "Narrative Context",
    category: "content",
    description: "Deep narrative text with drop cap styling and supporting context notes.",
    defaultTheme: "sand-2",
    recommendedCategories: ["artist_intro", "storytelling", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true
    }
  },
  {
    id: "fact",
    name: "Stat / Milestone",
    category: "content",
    description: "Oversized numerical metric or historical milestone with vibrant attention styling.",
    defaultTheme: "light",
    recommendedCategories: ["educational", "storytelling", "artist_intro", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: true,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "quote",
    name: "Spoken Words / Quote",
    category: "content",
    description: "Intimate spoken artist words in EB Garamond italic with wax-seal mark attribution.",
    defaultTheme: "violet",
    recommendedCategories: ["artist_intro", "behind_the_scenes", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: true,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "content_image_text",
    name: "Image with Supporting Text",
    category: "content",
    description: "Curated archival image frame with editorial caption and analytical paragraph.",
    defaultTheme: "light",
    recommendedCategories: ["artist_intro", "educational", "product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "content_split",
    name: "Split Image and Text",
    category: "content",
    description: "Side-by-side balanced composition comparing material and commentary.",
    defaultTheme: "sand-2",
    recommendedCategories: ["product_feature", "behind_the_scenes", "storytelling"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "content_full_width_image",
    name: "Full-Bleed Gallery",
    category: "content",
    description: "Visual focal point, gallery presentation with delicate bottom caption card.",
    defaultTheme: "dark",
    recommendedCategories: ["artist_intro", "behind_the_scenes", "product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: false,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "content_large_text",
    name: "Large Editorial Pull",
    category: "content",
    description: "High-impact editorial pull-narrative designed for resonant key messages.",
    defaultTheme: "lime",
    recommendedCategories: ["storytelling", "educational"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true
    }
  },
  {
    id: "content_numbered",
    name: "Numbered Principles",
    category: "content",
    description: "Structured sequence or key takeaways with catalog numerals.",
    defaultTheme: "sand-2",
    recommendedCategories: ["educational", "storytelling"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: true,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "content_process_steps",
    name: "Process Progression (3-Step)",
    category: "content",
    description: "Tactile step-by-step craft phases with numerals and concise summaries.",
    defaultTheme: "light",
    recommendedCategories: ["behind_the_scenes", "educational", "product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: true,
      artworkMeta: false,
      cta: false,
      regional: false
    }
  },
  {
    id: "content_artwork_showcase",
    name: "Artwork Placard Showcase",
    category: "content",
    description: "Museum placard format detailing title, medium, dimensions, and year.",
    defaultTheme: "espresso",
    recommendedCategories: ["artist_intro", "product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: true,
      cta: false,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "content_product_feature",
    name: "Product Feature & Provenance",
    category: "content",
    description: "Artistic object in focus, craft details, materials, and maker provenance.",
    defaultTheme: "light",
    recommendedCategories: ["product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: true,
      cta: false,
      regional: false
    }
  },

  // ── Turning Point Layout ──────────────────────────────
  {
    id: "dark",
    name: "Dark Turning Point",
    category: "turning_point",
    description: "Deep Earth Canvas (#1A1612) representing philosophy, friction, or timeless truth.",
    defaultTheme: "dark",
    recommendedCategories: ["artist_intro", "storytelling", "educational", "ai_generated"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: true,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: false,
      regional: true,
      pillCta: true
    }
  },

  // ── Closing Layouts ──────────────────────────────
  {
    id: "close",
    name: "Closing Reflection & Pill CTA",
    category: "closing",
    description: "Summary thought, reflection question, and clear call-to-action pills.",
    defaultTheme: "dark",
    recommendedCategories: ["ai_generated", "storytelling", "educational"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "close_artist_cta",
    name: "Artist Profile CTA",
    category: "closing",
    description: "Invitation to explore artist archive, watch interview, or connect on Sapgrain.",
    defaultTheme: "sand-2",
    recommendedCategories: ["artist_intro"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: true,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "close_explore_cta",
    name: "Archive Discovery CTA",
    category: "closing",
    description: "Call-to-action directing readers to the broader discipline or field research.",
    defaultTheme: "cobalt",
    recommendedCategories: ["educational", "storytelling"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "close_product_cta",
    name: "Product Enquiry CTA",
    category: "closing",
    description: "Numbered edition reservation or private collector acquisition enquiry.",
    defaultTheme: "espresso",
    recommendedCategories: ["product_feature"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "close_workshop_cta",
    name: "Workshop Registration CTA",
    category: "closing",
    description: "Opportunity announcement with dates, venue, and participant registration link.",
    defaultTheme: "sand-2",
    recommendedCategories: ["promotional"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  },
  {
    id: "close_brand_imprint",
    name: "Sapgrain Signature Imprint",
    category: "closing",
    description: "Quiet, dignified publication colophon and brand seal.",
    defaultTheme: "light",
    recommendedCategories: ["storytelling", "behind_the_scenes"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false
    }
  },
  {
    id: "close_sapgrain_cta",
    name: "Sapgrain End Card",
    category: "closing",
    description: "Brand-led final slide with an editorial headline, short invitation, and clear Sapgrain action.",
    defaultTheme: "dark",
    recommendedCategories: ["artist_intro", "storytelling", "educational", "product_feature", "behind_the_scenes", "promotional"],
    supportedFields: {
      eyebrow: true,
      headline: true,
      body: true,
      highlight: true,
      image: false,
      stat: false,
      quote: false,
      steps: false,
      artworkMeta: false,
      cta: true,
      regional: false,
      pillCta: true
    }
  }
];

export function getLayoutDefinition(id: SlideLayoutType): LayoutDefinition {
  const found = LAYOUT_REGISTRY.find((l) => l.id === id);
  return found || LAYOUT_REGISTRY[0];
}
