import * as XLSX from "xlsx";
import { CarouselProject, SlideData, SlideLayoutType, SlideTheme } from "../types/carousel";
import { STARTER_PROJECTS } from "../data/starterTemplates";

export interface BulkRowData {
  slideIndex?: number;
  layout?: string;
  eyebrow?: string;
  headline: string;
  highlight?: string;
  body?: string;
  imageUrl?: string;
  imageCaption?: string;
  pillCta?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  statNumber?: string;
  statLabel?: string;
  theme?: string;
  regionalText?: string;
}

/**
 * Standard column headers for the exportable template
 */
export const TEMPLATE_COLUMNS = [
  "Slide",
  "Layout",
  "Eyebrow",
  "Headline",
  "Highlight",
  "Body",
  "ImageUrl",
  "PillCta",
  "QuoteAuthor",
  "StatNumber",
  "Theme"
];

/**
 * Generates and downloads a pre-formatted Excel (.xlsx) template
 * populated with starter guidance or the active carousel sequence.
 */
export function downloadExcelTemplate(baseProject?: CarouselProject, format: "xlsx" | "csv" = "xlsx") {
  const project = baseProject || STARTER_PROJECTS[0];

  const rows = project.slides.map((s, idx) => ({
    Slide: idx + 1,
    Layout: s.layout,
    Eyebrow: s.eyebrow || "",
    Headline: s.headline || "",
    Highlight: s.highlight || "",
    Body: s.body || "",
    ImageUrl: s.images && s.images.length > 0 ? s.images[0].url : "",
    PillCta: s.accentData?.pillCta?.text || "",
    QuoteAuthor: s.accentData?.quoteAuthor || "",
    StatNumber: s.accentData?.statNumber || "",
    Theme: s.theme || "light"
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows, { header: TEMPLATE_COLUMNS });
  
  // Set nice column widths for Excel
  worksheet["!cols"] = [
    { wch: 8 },  // Slide
    { wch: 22 }, // Layout
    { wch: 18 }, // Eyebrow
    { wch: 38 }, // Headline
    { wch: 24 }, // Highlight
    { wch: 45 }, // Body
    { wch: 35 }, // ImageUrl
    { wch: 22 }, // PillCta
    { wch: 20 }, // QuoteAuthor
    { wch: 14 }, // StatNumber
    { wch: 12 }  // Theme
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sapgrain Carousel");

  const fileName = `sapgrain-carousel-template.${format}`;
  XLSX.writeFile(workbook, fileName, { bookType: format });
}

/**
 * Smart field name normalizer to accept flexible column headings
 * (e.g. "Title", "Headline", "Header", "Text", "Body", "Description", "Image", "Button", etc.)
 */
function normalizeKey(key: string): string {
  const clean = key.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  
  if (["slide", "slidenumber", "slideindex", "slideno", "no", "index", "#"].includes(clean)) return "slideIndex";
  if (["layout", "layouttype", "slidelayout", "format", "composition"].includes(clean)) return "layout";
  if (["eyebrow", "tag", "eyebrowtag", "category", "pillar", "kicker"].includes(clean)) return "eyebrow";
  if (["headline", "title", "head", "mainheadline", "statement"].includes(clean)) return "headline";
  if (["highlight", "highlightword", "glow", "glowword", "keyphrase"].includes(clean)) return "highlight";
  if (["body", "bodytext", "text", "description", "content", "prose", "copy"].includes(clean)) return "body";
  if (["imageurl", "image", "img", "photo", "photourl", "asseturl", "picture"].includes(clean)) return "imageUrl";
  if (["imagecaption", "caption", "photocaption"].includes(clean)) return "imageCaption";
  if (["pillcta", "cta", "button", "pill", "action", "actionbutton", "linktext"].includes(clean)) return "pillCta";
  if (["quoteauthor", "author", "by", "speaker", "artistname"].includes(clean)) return "quoteAuthor";
  if (["quoterole", "role", "curator", "occupation"].includes(clean)) return "quoteRole";
  if (["statnumber", "stat", "metric", "number", "value", "count"].includes(clean)) return "statNumber";
  if (["statlabel", "metriclabel", "unit"].includes(clean)) return "statLabel";
  if (["theme", "canvas", "background", "colortheme", "bg"].includes(clean)) return "theme";
  if (["regionaltext", "malayalam", "tamil", "indigenous", "glyph"].includes(clean)) return "regionalText";

  return clean;
}

/**
 * Parses uploaded Excel (.xlsx, .xls) or CSV file into structured rows
 */
export async function parseSpreadsheetFile(file: File): Promise<BulkRowData[]> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });

  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error("Spreadsheet does not contain any sheets.");
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const rawRows: Record<string, any>[] = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

  if (!rawRows || rawRows.length === 0) {
    throw new Error("Spreadsheet appears to be empty. Please include at least one row of content.");
  }

  const parsedRows: BulkRowData[] = rawRows.map((raw, idx) => {
    const row: any = {};
    for (const [key, val] of Object.entries(raw)) {
      const normalizedKey = normalizeKey(key);
      row[normalizedKey] = typeof val === "string" ? val.trim() : String(val ?? "").trim();
    }

    return {
      slideIndex: row.slideIndex ? parseInt(row.slideIndex, 10) : idx + 1,
      layout: row.layout || "",
      eyebrow: row.eyebrow || "",
      headline: row.headline || row.title || `Slide ${idx + 1}`,
      highlight: row.highlight || "",
      body: row.body || "",
      imageUrl: row.imageUrl || "",
      imageCaption: row.imageCaption || "",
      pillCta: row.pillCta || "",
      quoteAuthor: row.quoteAuthor || "",
      quoteRole: row.quoteRole || "",
      statNumber: row.statNumber || "",
      statLabel: row.statLabel || "",
      theme: row.theme || "",
      regionalText: row.regionalText || ""
    };
  });

  return parsedRows;
}

/**
 * Validates and sanitizes slide layout type against supported layouts
 */
function sanitizeLayout(rawLayout: string, fallback: SlideLayoutType): SlideLayoutType {
  const supported: SlideLayoutType[] = [
    "hook", "cover_full_image", "cover_editorial_headline", "cover_split",
    "cover_minimal_typography", "cover_numbered", "bold_typography_hook",
    "text", "fact", "quote", "electric_quote", "sticky_memo", "gallery_floating_card",
    "content_image_text", "content_split", "content_full_width_image", "content_large_text",
    "content_numbered", "content_process_steps", "content_artwork_showcase", "content_product_feature",
    "dark", "close", "close_artist_cta", "close_explore_cta", "close_product_cta", "close_workshop_cta", "close_brand_imprint"
  ];

  if (!rawLayout) return fallback;
  const match = supported.find(
    (s) => s.toLowerCase() === rawLayout.trim().toLowerCase().replace(/\s+/g, "_")
  );
  return match || fallback;
}

/**
 * Validates and sanitizes theme token against supported themes
 */
function sanitizeTheme(rawTheme: string, fallback: SlideTheme): SlideTheme {
  const supported: SlideTheme[] = [
    "light", "sand-2", "sand-3", "dark", "espresso", "cobalt", "blueprint", "violet", "lime", "yellow-memo"
  ];
  if (!rawTheme) return fallback;
  const clean = rawTheme.trim().toLowerCase().replace(/\s+/g, "-");
  const match = supported.find((t) => t === clean);
  return match || fallback;
}

/**
 * Auto-populates a CarouselProject from parsed spreadsheet rows,
 * using the chosen base template to govern composition flow and design foundations.
 */
export function populateProjectFromSpreadsheet(
  baseTemplate: CarouselProject,
  rows: BulkRowData[],
  projectTitle?: string
): CarouselProject {
  const baseSlides = baseTemplate.slides;

  const newSlides: SlideData[] = rows.map((row, idx) => {
    // Pick the corresponding slide from the base template for fallback layouts and styles
    const templateSlide = baseSlides[idx % baseSlides.length] || baseSlides[0];

    const slideLayout = sanitizeLayout(row.layout || "", templateSlide.layout);
    const slideTheme = sanitizeTheme(row.theme || "", templateSlide.theme);

    // Build images array
    const images = [];
    if (row.imageUrl) {
      images.push({
        id: `bulk-img-${idx + 1}`,
        url: row.imageUrl,
        caption: row.imageCaption || undefined,
        focalX: 50,
        focalY: 50,
        fit: "cover" as const
      });
    } else if (templateSlide.images && templateSlide.images.length > 0) {
      images.push(...templateSlide.images);
    }

    return {
      id: `slide-bulk-${Date.now()}-${idx + 1}`,
      slideIndex: idx + 1,
      layout: slideLayout,
      eyebrow: row.eyebrow || templateSlide.eyebrow || "",
      headline: row.headline,
      body: row.body || "",
      highlight: row.highlight || (row.headline.split(" ").slice(0, 3).join(" ")),
      highlightColor: templateSlide.highlightColor || "#293BAE",
      fontFamilyStyle: templateSlide.fontFamilyStyle || "serif",
      theme: slideTheme,
      accentData: {
        ...templateSlide.accentData,
        pillCta: row.pillCta ? { text: row.pillCta } : templateSlide.accentData?.pillCta,
        quoteAuthor: row.quoteAuthor || templateSlide.accentData?.quoteAuthor,
        quoteRole: row.quoteRole || templateSlide.accentData?.quoteRole,
        statNumber: row.statNumber || templateSlide.accentData?.statNumber,
        statLabel: row.statLabel || templateSlide.accentData?.statLabel,
        regionalText: row.regionalText || templateSlide.accentData?.regionalText
      },
      images
    };
  });

  return {
    ...baseTemplate,
    id: `project-bulk-${Date.now()}`,
    title: projectTitle?.trim() || `${baseTemplate.title} (Excel Import)`,
    updatedAt: new Date().toISOString(),
    slides: newSlides,
    caption: {
      headline: newSlides[0]?.headline || baseTemplate.caption.headline,
      body: newSlides[0]?.body || baseTemplate.caption.body,
      hashtags: baseTemplate.caption.hashtags
    }
  };
}
