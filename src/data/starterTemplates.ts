import { CarouselProject } from "../types/carousel";
import { CURATED_ASSETS } from "./curatedAssets";

export const STARTER_PROJECTS: CarouselProject[] = [
  // ── 1. BOLD CONTEMPORARY GALLERY: Space is Only Thought (Reference 1, 2, 3, 4) ──
  {
    id: "preset-space-is-thought",
    title: "Space is Only Thought — Contemporary Art in Unexpected Spaces",
    category: "storytelling",
    pillar: "The Artist",
    description: "Bold contemporary exhibition carousel with electric magenta highlights, modern grotesk typography, and pill actions.",
    status: "published",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Contemporary Art", "Exhibition", "Gallery", "Curated"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "Space is only thought: Cafe Addict Gallery Edition",
      body: "A room feels big or small, warm or cold, not because of its size, but because of what you're thinking while you stand in it.\n\nCafe Addict Art Gallery's second exhibition brings together 7 artists from across India, curated by Bblewrap.\n\nSwipe through the walls to meet the artists.",
      hashtags: ["#Sapgrain", "#ContemporaryArt", "#GalleryShow", "#ArtCuration", "#Culture"]
    },
    slides: [
      {
        id: "space-1",
        slideIndex: 1,
        layout: "hook",
        eyebrow: "THE SHOW",
        headline: "Space is only thought.",
        body: "Cafe Addict Art Gallery's second exhibition brings together 7 artists from across India, curated by Bblewrap.",
        highlight: "Space is only thought.",
        highlightColor: "#FF2E93", // Electric Magenta
        fontFamilyStyle: "sans",
        theme: "light",
        accentData: {
          pillCta: { text: "What's the idea? →" }
        },
        images: [{ id: "space-img-1", url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80", caption: "Catalogue: Cafe Addict Art Gallery" }]
      },
      {
        id: "space-2",
        slideIndex: 2,
        layout: "electric_quote",
        eyebrow: "THE IDEA",
        headline: "We don't occupy space so much as we think it into existence around us.",
        body: "A room feels big or small, warm or cold, not because of its size, but because of what you're thinking while you stand in it.",
        highlight: "think it into existence",
        highlightColor: "#FF2E93",
        fontFamilyStyle: "sans",
        theme: "light",
        accentData: {
          quoteAuthor: "Bblewrap",
          quoteRole: "curator",
          pillCta: { text: "Now, the artists →" }
        },
        images: []
      },
      {
        id: "space-3",
        slideIndex: 3,
        layout: "cover_full_image",
        eyebrow: "THE ATMOSPHERE",
        headline: "Coffee in one hand, contemporary art on every wall.",
        body: "This Edappally café's new show runs till February. Experience living art outside the white cube.",
        highlight: "contemporary art",
        highlightColor: "#FF2E93",
        fontFamilyStyle: "sans",
        theme: "dark",
        accentData: {
          pillCta: { text: "Swipe through the walls →" }
        },
        images: [{ id: "space-img-2", url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80", caption: "Edappally Gallery Space" }]
      },
      {
        id: "space-4",
        slideIndex: 4,
        layout: "close",
        eyebrow: "WHATSAROUND",
        headline: "Go where life's around.",
        body: "Events, food, and hidden creative stories from your city. Discover independent spaces on Sapgrain.",
        highlight: "life's around.",
        highlightColor: "#FF2E93",
        fontFamilyStyle: "sans",
        theme: "dark",
        accentData: {
          ctaText: "Explore @sapgrain",
          pillCta: { text: "Save & share ↗" }
        },
        images: []
      }
    ]
  },

  // ── 2. ENERGETIC BLUEPRINT & STICKY MEMO (Reference 5, 6, 7) ──
  {
    id: "preset-sticky-notes",
    title: "The Sticky Note Method for Wild Ideas",
    category: "educational",
    pillar: "Behind Sapgrain",
    description: "High-voltage electric blueprint grid with tactile yellow sticky notes and bold playful typography.",
    status: "published",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Creative Process", "Ideas", "Blueprint", "Sticky Notes"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "If you have a lot of ideas but never do anything with them...",
      body: "Keeping all your ideas in a notebook or list keeps them there, likely forever.\n\nHaving one idea on a sticky note means you can physically move it, clash it with other ideas, and build something real.",
      hashtags: ["#SapgrainStudio", "#CreativeProcess", "#DesignThinking", "#StickyNotes", "#Ideation"]
    },
    slides: [
      {
        id: "sticky-1",
        slideIndex: 1,
        layout: "bold_typography_hook",
        eyebrow: "CREATIVE FRICTION",
        headline: "If you have a lot of IDEAS but never do anything with these ideas...",
        body: "Why brilliant notebooks become graveyards of good intentions.",
        highlight: "IDEAS",
        highlightColor: "#FFD600", // Canary Yellow on Blueprint
        fontFamilyStyle: "marker",
        theme: "blueprint", // Electric Blue Grid
        accentData: {
          pillCta: { text: "Here is the shift →" }
        },
        images: []
      },
      {
        id: "sticky-2",
        slideIndex: 2,
        layout: "sticky_memo",
        eyebrow: "THE SHIFT",
        headline: "WHICH IS WHERE STICKY NOTES COME INTO PLAY!",
        body: "Keeping all of your ideas in a notebook or list keeps them there, likely forever.",
        highlight: "COME INTO PLAY!",
        highlightColor: "#E96842",
        fontFamilyStyle: "marker",
        theme: "blueprint",
        accentData: {
          statLabel: "Having one idea on a sticky note means YOU CAN USE IT."
        },
        images: []
      },
      {
        id: "sticky-3",
        slideIndex: 3,
        layout: "bold_typography_hook",
        eyebrow: "STUDIO PRACTICE",
        headline: "Put them on the wall. Group them. Discard the rest.",
        body: "Physical spatial movement unlocks connections your screen never could.",
        highlight: "Put them on the wall",
        highlightColor: "#FFD600",
        fontFamilyStyle: "marker",
        theme: "blueprint",
        accentData: {
          pillCta: { text: "Start your board →" }
        },
        images: []
      }
    ]
  },

  // ── 3. ASIGN DISCOVER: RENAISSANCE ESPRESSO (Reference 8, 9, 10) ──
  {
    id: "preset-asign-discover",
    title: "Painters Once Mixed Their Colours With Egg Yolk",
    category: "educational",
    pillar: "The Practice",
    description: "Deep Renaissance espresso canvas with floating museum placard card and gold vermilion accents.",
    status: "ready_for_review",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Egg Tempera", "Renaissance", "Pigments", "Art History"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "When Egg Yolk Became Paint: The Science Behind Egg Tempera",
      body: "Long before synthetic paint tubes, artists needed something to bind powdered pigments into workable paint. Botticelli and Fra Angelico found their answer in egg yolk.\n\nRead the full monograph on Sapgrain Discover.",
      hashtags: ["#SapgrainDiscover", "#EggTempera", "#RenaissanceArt", "#PigmentScience", "#ArtHistory"]
    },
    slides: [
      {
        id: "egg-1",
        slideIndex: 1,
        layout: "cover_editorial_headline",
        eyebrow: "DISCOVER · VOL. 01",
        headline: "Painters Once Mixed Their Colours With Egg Yolk",
        body: "Italian Renaissance painters such as Fra Angelico and Botticelli used it to hold powdered colour together.",
        highlight: "With Egg Yolk",
        highlightColor: "#E96842", // Vermilion
        fontFamilyStyle: "sans",
        theme: "espresso", // Deep chocolate #1B110B
        accentData: {
          pillCta: { text: "asign.art" }
        },
        images: [{ id: "egg-img-1", url: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1200&q=80", caption: "Tempera and gold on wood" }]
      },
      {
        id: "egg-2",
        slideIndex: 2,
        layout: "gallery_floating_card",
        eyebrow: "THE ESSAY",
        headline: "The Strange Science Behind Egg Tempera",
        body: "How scientists can still find the egg in a painting centuries later. Long before synthetic paint tubes, artists found nature's strongest protein binder.",
        highlight: "Strange Science",
        highlightColor: "#E96842",
        fontFamilyStyle: "sans",
        theme: "espresso",
        accentData: {
          artworkMeta: {
            title: "Botticelli's Annunciation in New York",
            medium: "Tempera and gold on wood",
            year: "Circa 1490"
          },
          pillCta: { text: "Read essay on asign.art →" }
        },
        images: [{ id: "egg-img-2", url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80", caption: "The Metropolitan Museum of Art" }]
      },
      {
        id: "egg-3",
        slideIndex: 3,
        layout: "close",
        eyebrow: "SAPGRAIN DISCOVER",
        headline: "Explore the Science of Historical Pigments",
        body: "From Renaissance egg yolks to Kerala vegetable soot, discover material culture with Sapgrain.",
        highlight: "Historical Pigments",
        highlightColor: "#E96842",
        fontFamilyStyle: "sans",
        theme: "espresso",
        accentData: {
          ctaText: "Discover the Field Archive",
          pillCta: { text: "asign.art" }
        },
        images: []
      }
    ]
  },

  // ── 4. RAJEEV PULAVAR — SHADOW PUPPETRY (UPGRADED WITH COBALT & VERMILION) ──
  {
    id: "starter-artist-intro",
    title: "Rajeev Pulavar — The Shadow of Sacred Stories",
    category: "artist_intro",
    pillar: "The Artist",
    description: "Master shadow puppeteer Rajeev Pulavar and the 400-year matrilineal art of Tholpavakoothu.",
    status: "published",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Tholpavakoothu", "Puppetry", "Kerala", "Living Heritage"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "Rajeev Pulavar: The Living Shadow of Koonathara",
      body: "Behind a forty-two foot linen screen, 21 coconut half-shell lamps flicker in the temple night. To watch Tholpavakoothu is to enter living sacred light.",
      hashtags: ["#Sapgrain", "#Tholpavakoothu", "#LivingHeritage", "#ArtisanArchive"]
    },
    slides: [
      {
        id: "slide-ai-1",
        slideIndex: 1,
        layout: "hook",
        eyebrow: "FIELD ARCHIVE · NO. 14",
        headline: "The Shadow is Truer Than the Body",
        body: "Inside the 400-year ritual theatre of Rajeev Pulavar, where light is sculptured from coconut oil flames and pierced deerskin.",
        highlight: "Truer Than the Body",
        highlightColor: "#293BAE", // Electric Cobalt
        theme: "light",
        accentData: {
          regionalText: "തോൽപ്പാവക്കൂത്ത്",
          pillCta: { text: "Meet the master →" }
        },
        images: [{ id: "img-1", url: CURATED_ASSETS[0].url, caption: "Rajeev Pulavar in Koonathara" }]
      },
      {
        id: "slide-ai-2",
        slideIndex: 2,
        layout: "electric_quote",
        eyebrow: "THE PHILOSOPHY",
        headline: "The puppet is only skin until the flame breathes into its perforations.",
        body: "We do not perform for applause. The temple koothumadam faces the deity; even if no audience sits in the courtyard, the story must be chanted to its end.",
        highlight: "the flame breathes",
        highlightColor: "#E96842", // Vermilion
        theme: "violet", // Soft Violet
        accentData: {
          quoteAuthor: "Rajeev Pulavar",
          quoteRole: "13th Generation Master Puppeteer",
          pillCta: { text: "Explore the chants →" }
        },
        images: []
      },
      {
        id: "slide-ai-3",
        slideIndex: 3,
        layout: "fact",
        eyebrow: "SCALE & MATERIAL",
        headline: "Twenty-One Flames of Coconut Oil",
        body: "Behind a forty-two foot white linen screen, 21 halved coconut shells burn throughout the night.",
        highlight: "Twenty-One Flames",
        highlightColor: "#293BAE",
        theme: "light",
        accentData: {
          statNumber: "21",
          statLabel: "Coconut Wick Lamps Lit Per Performance"
        },
        images: []
      },
      {
        id: "slide-ai-4",
        slideIndex: 4,
        layout: "dark",
        eyebrow: "TURNING POINT",
        headline: "When the Screen Goes Dark, What Remains?",
        body: "In a world of fleeting synthetic pixels, Tholpavakoothu asks us to trust the intelligence of shadow.",
        highlight: "intelligence of shadow",
        highlightColor: "#E96842",
        theme: "dark",
        accentData: {},
        images: []
      },
      {
        id: "slide-ai-5",
        slideIndex: 5,
        layout: "close",
        eyebrow: "SAPGRAIN ARCHIVE",
        headline: "Explore the Koonathara Field Recordings",
        body: "Read the complete photo essay and listen to vocal chants recorded on site.",
        highlight: "Koonathara Field Recordings",
        highlightColor: "#293BAE",
        theme: "light",
        accentData: {
          ctaText: "Discover at sapgrain.com",
          pillCta: { text: "Save & share ↗" }
        },
        images: []
      }
    ]
  }
];
