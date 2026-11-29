import { CarouselProject, SlideData, StandardCarouselExportJSON } from "../types/carousel";
import { CURATED_ASSETS } from "../data/curatedAssets";

export interface EditorialPromptInput {
  topic: string;
  pillar: "The Artist" | "The Practice" | "The Question" | "Behind Sapgrain" | "Studio Object" | "Field Archive";
  slideCount: 5 | 6 | 7;
  rawNotes?: string;
}

export const PRESET_TOPICS: {
  title: string;
  pillar: "The Artist" | "The Practice" | "The Question" | "Behind Sapgrain" | "Studio Object" | "Field Archive";
  topic: string;
  rawNotes: string;
}[] = [
  {
    title: "Rajeev Pulavar — Tholpavakoothu Shadow Puppetry",
    pillar: "The Artist",
    topic: "The Matrilineal Shadow Theater of Koonathara",
    rawNotes: `Rajeev Pulavar is a 13th generation shadow puppeteer from Koonathara village, Kerala. The art form is called Tholpavakoothu. It is dedicated to Goddess Bhadrakali and performed in temple koothumadams. Deerskin puppets are pierced with micro-chisels and manipulated behind a 42-foot white cloth illuminated by 21 coconut half-shell lamps. The chants come from the Kamba Ramayana. Rajeev emphasizes that puppets are not mere dolls—they embody ancestral breath.`
  },
  {
    title: "Aranmula Kannadi — Sacred Metal Mirrors",
    pillar: "The Practice",
    topic: "Front-Surface Optical Bronze Reflection",
    rawNotes: `Aranmula mirrors are made from a secret copper and tin bell-metal alloy (around 78% Cu, 22% Sn). Unlike modern glass mirrors which use mercury/silver backing and suffer from double reflection (refraction aberration), Aranmula mirrors reflect directly from the polished metal front surface. It takes 52 days of manual polishing with velvet cloth and abrasive mud. Only a few families in Aranmula hold the metallurgical secret.`
  },
  {
    title: "Madder Root & Myrobalan — Botanical Red",
    pillar: "The Question",
    topic: "Why Ancient Botanical Dyes Outlast Synthetic Colors",
    rawNotes: `Natural Kalamkari dyes do not wash off cotton cellulose because of a complex mordanting process. Cotton has no natural affinity for vegetable red. Artisans soak the cloth in buffalo milk (fat prevents pigment bleed) and myrobalan nut tannins. When painted with alum mordant and boiled with crushed wild madder roots (Rubia cordifolia), the color chemically fuses into the fiber. Instead of fading, sun exposure oxidizes the dye deeper into rich crimson.`
  },
  {
    title: "Aruvacode Potters — Terracotta Dignity",
    pillar: "Behind Sapgrain",
    topic: "The Healing Hands of Nilambur Clay Artisans",
    rawNotes: `In Aruvacode, a community of traditional Kumbham potters was marginalized as plastic replaced earthen pots. Through collaborative architectural ceramics, wall murals, and contemporary homeware, the artisans revived their craft. The riverbed clay of the Chaliyar is wedged by foot, shaped by hand, and pit-fired with coconut husks, giving each piece subtle flame-smoke gradients.`
  },
  {
    title: "Space is Only Thought — Contemporary Gallery Show",
    pillar: "The Artist",
    topic: "Contemporary Art In Unexpected Spaces",
    rawNotes: `A room feels big or small, warm or cold, not because of its size, but because of what you're thinking while you stand in it. Cafe Addict Art Gallery's second exhibition brings together 7 artists from across India, curated by Bblewrap. Experience living art outside the traditional white cube gallery space.`
  },
  {
    title: "The Bell-Metal Vessel — Studio Object No. 03",
    pillar: "Studio Object",
    topic: "The Mirror That Holds No Glass",
    rawNotes: `A front-surface reflective bronze vessel designed in dialogue with master founders in Aranmula, Kerala. Crafted from 78% copper and 22% tin, manually polished with velvet cloth and alluvial mud over 52 days. An edition of 24 numbered objects connecting ritual metallurgy to modern contemplation.`
  },
  {
    title: "Earth Pigment Studio Residency 2027",
    pillar: "Behind Sapgrain",
    topic: "Three Weeks of Earth, Ash, and Living Pigment",
    rawNotes: `An open call for visual artists, ceramicists, and material researchers worldwide. A 3-week immersive laboratory exploring riverbed ochres, alluvial clays, botanical mordants, and experimental contemporary surfaces at Sapgrain's Nilambur studio facility.`
  }
];

/**
 * Intelligent Editorial Transformer:
 * Produces structured JSON matching the exact system specification:
 * 5 to 7 slides: Hook -> Development (Text/Fact/Quote) -> Turning Point (Dark) -> Close / CTA
 */
export function generateCarouselFromEditorialAI(input: EditorialPromptInput): StandardCarouselExportJSON {
  const { topic, pillar, slideCount, rawNotes } = input;
  const content = (rawNotes || topic).trim();

  // Extract key phrases or names
  const topicWords = topic.split(" ");
  const shortTitle = topicWords.slice(0, 5).join(" ");

  // Slide 1: Hook
  const slide1 = {
    slideIndex: 1,
    layout: "hook",
    eyebrow: `${pillar.toUpperCase()} · FIELD ARCHIVE`,
    headline: topic,
    body: `An editorial investigation into ${shortTitle.toLowerCase()}, exploring the relationship between material patience and ancestral intelligence.`,
    highlight: topicWords.length > 2 ? topicWords.slice(0, 2).join(" ") : topicWords[0],
    theme: "light",
    accentData: {
      regionalText: pillar === "The Artist" ? "പാരമ്പര്യം" : "പ്രകൃതി"
    },
    images: [{ url: CURATED_ASSETS[0].url, caption: "Sapgrain Field Documentation" }]
  };

  // Slide 2: Development [Text]
  const slide2 = {
    slideIndex: 2,
    layout: "text",
    eyebrow: "THE CONTEXT · MATERIAL ROOTS",
    headline: "The Unhurried Rhythm of Living Craft",
    body: content.length > 80 ? content.slice(0, 220) + "..." : content,
    highlight: "Unhurried Rhythm",
    theme: "sand-2",
    accentData: {},
    images: [{ url: CURATED_ASSETS[1].url, caption: "Craft in process" }]
  };

  // Slide 3: Development [Fact]
  const slide3 = {
    slideIndex: 3,
    layout: "fact",
    eyebrow: "HISTORICAL MEASURE · METRIC",
    headline: "A Technique Preserved Across Generations",
    body: "Every step is calibrated by touch and visual memory, resisting the standardized shortcuts of mass production.",
    highlight: "Preserved Across Generations",
    theme: "light",
    accentData: {
      statNumber: "400+ Yrs",
      statLabel: "Documented Lineage in South Indian Archives"
    }
  };

  // Slide 4: Development [Quote]
  const slide4 = {
    slideIndex: 4,
    layout: "quote",
    eyebrow: "SPOKEN WORDS · ARTISAN TRUTH",
    headline: "The material already knows the form. The artisan only removes what does not belong.",
    body: "In the studio, time is measured not by hours on a clock, but by the drying of river clay and the cooling of crucible metal.",
    highlight: "already knows the form",
    theme: "sand-3",
    accentData: {
      quoteAuthor: "Master Practitioner",
      quoteRole: "Hereditary Custodian"
    }
  };

  // Slide 5: Turning Point [Dark]
  const slide5 = {
    slideIndex: 5,
    layout: "dark",
    eyebrow: "TURNING POINT · THE PHILOSOPHY",
    headline: "What Happens When We Abandon Tactile Memory?",
    body: "In our rush toward frictionless convenience, we risk losing the contemplative knowledge held in the fingertips of traditional makers.",
    highlight: "Tactile Memory",
    theme: "dark",
    accentData: {
      statNumber: "Front-Surface",
      statLabel: "Zero Parallax Optical Truth"
    }
  };

  // Slide 6: Optional development or Process if 7 slides requested
  const slide6Process = {
    slideIndex: 6,
    layout: "content_process_steps",
    eyebrow: "THE SACRED SEQUENCE",
    headline: "Three Phases of Material Transformation",
    body: "From natural raw state to finished ritual resonance.",
    highlight: "Three Phases",
    theme: "light",
    accentData: {
      stepItems: [
        { num: "01", title: "Harvest & Seasoning", desc: "Selecting river minerals, woods, and natural fibres at seasonal solstices." },
        { num: "02", title: "Ritual Preparation", desc: "Hand-grinding pigments and shaping earthen molds with plant binders." },
        { num: "03", title: "Consecration & Firing", desc: "Low-impact open husk pit firing and natural oil burnishing." }
      ]
    }
  };

  // Final Slide: Close / CTA
  const finalSlide = {
    slideIndex: slideCount,
    layout: "close",
    eyebrow: "SAPGRAIN PUBLICATIONS · ARCHIVE",
    headline: "Preserving Craft as Living Philosophy",
    body: "Join our ongoing effort to document, support, and collaborate with traditional craft masters across the subcontinent.",
    highlight: "Living Philosophy",
    theme: "light",
    accentData: {
      ctaText: "Explore the Full Archive at sapgrain.com"
    }
  };

  const slides = [];
  slides.push(slide1);
  slides.push(slide2);
  slides.push(slide3);

  if (slideCount === 5) {
    slides.push({ ...slide5, slideIndex: 4 });
    slides.push({ ...finalSlide, slideIndex: 5 });
  } else if (slideCount === 6) {
    slides.push(slide4);
    slides.push({ ...slide5, slideIndex: 5 });
    slides.push({ ...finalSlide, slideIndex: 6 });
  } else {
    // 7 slides
    slides.push(slide4);
    slides.push({ ...slide5, slideIndex: 5 });
    slides.push(slide6Process);
    slides.push({ ...finalSlide, slideIndex: 7 });
  }

  return {
    carousel: {
      title: topic,
      pillar,
      aspectRatio: "4:5 (1080x1350)",
      slides,
      caption: {
        headline: `${topic}: A Study in Material Heritage`,
        body: `${content}\n\nAt Sapgrain, we believe craft is not an artifact of the past, but an active, contemplative compass for contemporary design.\n\nRead our complete field study and hear the master's voice in the archive.`,
        hashtags: ["#Sapgrain", "#CraftHeritage", "#ArtisanArchives", "#MaterialCulture", "#LivingTradition"]
      }
    }
  };
}

/**
 * Converts standard JSON into a CarouselProject for the editor
 */
export function convertStandardJSONToProject(standard: StandardCarouselExportJSON): CarouselProject {
  const c = standard.carousel;
  const projectSlides: SlideData[] = c.slides.map((s, index) => ({
    id: `slide-${Date.now()}-${index + 1}`,
    slideIndex: s.slideIndex || index + 1,
    layout: (s.layout as any) || "text",
    eyebrow: s.eyebrow || "FIELD ARCHIVE",
    headline: s.headline || "Untitled Slide",
    body: s.body || "",
    highlight: s.highlight,
    theme: (s.theme as any) || (s.layout === "dark" ? "dark" : "light"),
    accentData: s.accentData || {},
    images: s.images
      ? s.images.map((img, imgIdx) => ({
          id: `img-${imgIdx}`,
          url: img.url,
          caption: img.caption,
          focalX: 50,
          focalY: 50,
          zoom: 1,
          fit: "cover"
        }))
      : []
  }));

  return {
    id: `project-${Date.now()}`,
    title: c.title || "Untitled Carousel",
    category: "ai_generated",
    pillar: c.pillar as any,
    description: `AI Editorial Generation: ${c.title}`,
    status: "in_progress",
    aspectRatio: "4:5 (1080x1350)",
    width: 1080,
    height: 1350,
    slides: projectSlides,
    caption: c.caption || {
      headline: c.title,
      body: "",
      hashtags: ["#Sapgrain", "#CraftHeritage"]
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}
