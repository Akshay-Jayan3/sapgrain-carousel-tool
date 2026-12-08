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
        highlightColor: "#293BAE", // Sapgrain cobalt accent
        fontFamilyStyle: "serif",
        theme: "light",
        accentData: {
          pillCta: { text: "What's the idea?" }
        },
         images: [{ id: "img-1", url: CURATED_ASSETS[1].url, caption: "Rajeev Pulavar in Koonathara" }]
      },
      {
        id: "space-2",
        slideIndex: 2,
        layout: "electric_quote",
        eyebrow: "THE IDEA",
        headline: "We don't occupy space so much as we think it into existence around us.",
        body: "A room feels big or small, warm or cold, not because of its size, but because of what you're thinking while you stand in it.",
        highlight: "think it into existence",
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "light",
        accentData: {
          quoteAuthor: "Bblewrap",
          quoteRole: "curator",
          pillCta: { text: "Meet the artists" }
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
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "dark",
        accentData: {
          pillCta: { text: "Swipe through the walls" }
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
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "dark",
        accentData: {
          ctaText: "Explore @sapgrain",
          pillCta: { text: "Save and share" }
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
          pillCta: { text: "Here is the shift" }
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
          pillCta: { text: "Start your board" }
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
        fontFamilyStyle: "serif",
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
        fontFamilyStyle: "serif",
        theme: "espresso",
        accentData: {
          artworkMeta: {
            title: "Botticelli's Annunciation in New York",
            medium: "Tempera and gold on wood",
            year: "Circa 1490"
          },
          pillCta: { text: "Read the essay on asign.art" }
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
        fontFamilyStyle: "serif",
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
          pillCta: { text: "Meet the master" }
        },
        images: [{ id: "img-1", url: CURATED_ASSETS[4].url, caption: "Rajeev Pulavar in Koonathara" }]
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
          pillCta: { text: "Explore the chants" }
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
          pillCta: { text: "Save and share" }
        },
        images: []
      }
    ]
  },

  // ── 5. PRODUCT FEATURE: The Bell-Metal Vessel (Category D) ──
  {
    id: "preset-product-feature",
    title: "The Bell-Metal Mirror Vessel — Studio Edition No. 03",
    category: "product_feature",
    pillar: "Studio Object",
    description: "Artist-designed collaborative object crafted with Aranmula bell-metal masters.",
    status: "ready_for_review",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Product Design", "Bell Metal", "Aranmula", "Collaboration"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "The Bell-Metal Mirror Vessel: Sapgrain Studio Edition 03",
      body: "A front-surface reflective bronze vessel designed in dialogue with master founders in Kerala.\n\nLimited edition of 24 pieces.",
      hashtags: ["#SapgrainStudio", "#ObjectDesign", "#BellMetal", "#ContemporaryCraft"]
    },
    slides: [
      {
        id: "prod-1",
        slideIndex: 1,
        layout: "cover_full_image",
        eyebrow: "STUDIO OBJECT · ED. 03",
        headline: "The Mirror That Holds No Glass",
        body: "Hand-cast front-surface bronze reflection created with master metallurgists in Aranmula.",
        highlight: "Holds No Glass",
        highlightColor: "#E96842",
        fontFamilyStyle: "serif",
        theme: "espresso",
        accentData: {
          pillCta: { text: "Discover the object" }
        },
        images: [{ id: "prod-img-1", url: CURATED_ASSETS[1].url, caption: "Front-Surface Bell Metal Mirror" }]
      },
      {
        id: "prod-2",
        slideIndex: 2,
        layout: "content_product_feature",
        eyebrow: "MATERIAL & FORM",
        headline: "78% Copper, 22% Tin, 52 Days of Velvet Mud Polish",
        body: "Unlike silvered glass, the reflection happens directly on the bronze crystal lattice, eliminating optical refraction.",
        highlight: "52 Days of Velvet Mud",
        highlightColor: "#E96842",
        fontFamilyStyle: "serif",
        theme: "sand-2",
        accentData: {
          artworkMeta: {
            title: "Aranmula Specimen Object",
            year: "Limited Edition of 24",
            medium:"asdasd"
          }
        },
        images: [{ id: "prod-img-2", url: CURATED_ASSETS[1].url, caption: "Optical polish detail" }]
      },
      {
        id: "prod-3",
        slideIndex: 3,
        layout: "close_product_cta",
        eyebrow: "EDITION ENQUIRY",
        headline: "Edition of 24 · Hand Numbered with Archival Seal",
        body: "Available exclusively through the Sapgrain Studio archive for collectors and cultural institutions.",
        highlight: "Edition of 24",
        highlightColor: "#E96842",
        fontFamilyStyle: "serif",
        theme: "espresso",
        accentData: {
          ctaText: "Inquire at studio@sapgrain.com",
          pillCta: { text: "Request the spec sheet" }
        },
        images: []
      }
    ]
  },

  // ── 6. PROMOTIONS & ENQUIRIES: Earth Pigment Residency 2027 (Category F) ──
  {
    id: "preset-promotional-residency",
    title: "Open Call: Contemporary Earth Pigment Residency 2027",
    category: "promotional",
    pillar: "Behind Sapgrain",
    description: "Open invitation for artists, designers, and researchers to join a 3-week studio residency.",
    status: "published",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    tags: ["Open Call", "Residency", "Pigments", "Research"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    caption: {
      headline: "Open Call: Contemporary Earth Pigment Residency 2027",
      body: "A 3-week laboratory exploring indigenous mineral soils, botanical mordants, and contemporary mark-making.\n\nApplications open till February 28.",
      hashtags: ["#SapgrainResidency", "#OpenCall", "#EarthPigments", "#StudioLaboratory"]
    },
    slides: [
      {
        id: "promo-1",
        slideIndex: 1,
        layout: "hook",
        eyebrow: "OPEN CALL · 2027",
        headline: "Three Weeks of Earth, Ash, and Living Pigment",
        body: "Sapgrain invites 6 artists and researchers to explore raw regional minerals in our Nilambur studio laboratory.",
        highlight: "Three Weeks of Earth",
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "light",
        accentData: {
          pillCta: { text: "Residency details" }
        },
        images: [{ id: "promo-img-1", url: CURATED_ASSETS[3].url, caption: "Clay and riverbed minerals" }]
      },
      {
        id: "promo-2",
        slideIndex: 2,
        layout: "content_process_steps",
        eyebrow: "THE CURRICULUM",
        headline: "From Field Foraging to Contemporary Surface",
        body: "A progressive laboratory connecting geological memory to new artistic bodies of work.",
        highlight: "Field Foraging",
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "light",
        accentData: {
          stepItems: [
            { num: "01", title: "Soil Foraging", desc: "Riverbed ochres & alluvial clays" },
            { num: "02", title: "Binder Alchemy", desc: "Tempera, casein & botanical gums" },
            { num: "03", title: "Public Show", desc: "Exhibition at Cafe Addict Gallery" }
          ]
        },
        images: []
      },
      {
        id: "promo-3",
        slideIndex: 3,
        layout: "close_workshop_cta",
        eyebrow: "PARTICIPATION",
        headline: "Applications Close February 28 · 6 Fellows Selected",
        body: "Open to visual artists, ceramicists, architects, and material researchers worldwide.",
        highlight: "February 28",
        highlightColor: "#293BAE",
        fontFamilyStyle: "serif",
        theme: "light",
        accentData: {
          ctaText: "Apply at sapgrain.com/residency",
          pillCta: { text: "Download the brief" }
        },
        images: []
      }
    ]
  }
];
