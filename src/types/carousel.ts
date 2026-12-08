export type CarouselCategory =
  | "artist_intro"
  | "storytelling"
  | "educational"
  | "product_feature"
  | "behind_the_scenes"
  | "promotional"
  | "ai_generated";

export type CarouselStatus =
  | "draft"
  | "in_progress"
  | "ready_for_review"
  | "approved"
  | "published";

export type SlideLayoutType =
  // Opening layouts
  | "hook"
  | "cover_full_image"
  | "cover_editorial_headline"
  | "cover_split"
  | "cover_minimal_typography"
  | "cover_numbered"
  | "bold_typography_hook"
  // Development & content layouts
  | "text"
  | "fact"
  | "quote"
  | "electric_quote"
  | "sticky_memo"
  | "gallery_floating_card"
  | "content_image_text"
  | "content_split"
  | "content_full_width_image"
  | "content_large_text"
  | "content_numbered"
  | "content_multi_image"
  | "content_process_steps"
  | "content_artwork_showcase"
  | "content_product_feature"
  // Turning Point
  | "dark"
  // Closing layouts
  | "close"
  | "close_artist_cta"
  | "close_explore_cta"
  | "close_product_cta"
  | "close_workshop_cta"
  | "close_brand_imprint"
  | "close_sapgrain_cta";

export type SlideTheme =
  | "light"        // Sand-1 Cream (#FBF8F1)
  | "sand-2"       // Sand-2 Raised (#F5F0E6)
  | "sand-3"       // Sand-3 Aged Parchment (#EDE5D3)
  | "dark"         // Earth-1 Charcoal (#1A1612)
  | "espresso"     // Deep Renaissance Espresso (#1B110B)
  | "cobalt"       // Electric Klein Cobalt (#293BAE)
  | "blueprint"    // Electric Blue Blueprint Grid (#0A58F6)
  | "violet"       // Soft Contemplation Violet (#EDE5F4)
  | "lime"         // Fresh Technique Lime (#EFF3D3)
  | "yellow-memo"; // Studio Post-it Yellow (#FAF8DC)

export interface SlideImage {
  id: string;
  url: string;
  caption?: string;
  focalX?: number; // 0 to 100%
  focalY?: number; // 0 to 100%
  zoom?: number;   // 1 to 2
  fit?: "cover" | "contain";
}

export interface StepItem {
  num: string;
  title: string;
  desc: string;
}

export interface ArtworkMeta {
  title: string;
  medium: string;
  dimensions?: string;
  year?: string;
  location?: string;
}

export interface PillCtaData {
  text: string;
  link?: string;
  style?: "solid" | "outline";
}

export interface StickyMemoItem {
  text: string;
  color?: "yellow" | "white" | "lime" | "pink";
  highlightWord?: string;
  highlightColor?: string;
}

export interface AccentData {
  statNumber?: string;
  statLabel?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  ctaText?: string;
  ctaLink?: string;
  regionalText?: string;
  artworkMeta?: ArtworkMeta;
  stepItems?: StepItem[];
  secondaryImage?: string;
  pillCta?: PillCtaData;
  stickyItems?: StickyMemoItem[];
  showSeal?: boolean;
}

export interface SlideData {
  id: string;
  slideIndex: number;
  layout: SlideLayoutType;
  eyebrow: string;
  headline: string;
  body: string;
  highlight?: string;
  highlightColor?: string; // e.g. #293BAE, #E96842, #3D5A2A, #C5D65B, #F3EFAE
  fontFamilyStyle?: "sans" | "serif" | "marker";
  theme: SlideTheme;
  accentData: AccentData;
  images: SlideImage[];
  showSeal?: boolean;
}

export interface CaptionData {
  headline: string;
  body: string;
  hashtags: string[];
}

export interface StructuredContentProfile {
  artistName?: string;
  craft?: string;
  location?: string;
  shortIntro?: string;
  creativeJourney?: string;
  practicePhilosophy?: string;
  materials?: string;
  inspirations?: string;
  selectedArtworks?: string[];
  profileLink?: string;
}

export interface CarouselProject {
  id: string;
  title: string;
  category: CarouselCategory;
  pillar?: "The Artist" | "The Practice" | "The Question" | "Behind Sapgrain" | "Studio Object" | "Field Archive";
  description: string;
  status: CarouselStatus;
  aspectRatio: "4:5 (1080x1350)";
  width: number;  // 1080
  height: number; // 1350
  slides: SlideData[];
  caption: CaptionData;
  structuredContent?: StructuredContentProfile;
  associatedArtist?: string;
  associatedProduct?: string;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
}

export interface StandardCarouselExportJSON {
  carousel: {
    title: string;
    pillar: string;
    aspectRatio: "4:5 (1080x1350)";
    slides: {
      slideIndex: number;
      layout: string;
      eyebrow: string;
      headline: string;
      body: string;
      highlight?: string;
      highlightColor?: string;
      theme: string;
      accentData: AccentData;
      images?: {
        url: string;
        caption?: string;
      }[];
    }[];
    caption: {
      headline: string;
      body: string;
      hashtags: string[];
    };
  };
}
