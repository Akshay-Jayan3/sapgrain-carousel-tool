import React from "react";
import { SlideData } from "../../types/carousel";
import { HighlightText } from "./HighlightText";
import { WaxSeal } from "./WaxSeal";

interface SlideCanvasProps {
  slide: SlideData;
  totalSlides: number;
  showSafeAreas?: boolean;
  showGrain?: boolean;
  scale?: number;
  interactive?: boolean;
  onUpdateSlide?: (updated: Partial<SlideData>) => void;
  exportMode?: boolean;
  canvasRef?: React.RefObject<HTMLDivElement | null>;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({
  slide,
  totalSlides,
  showSafeAreas = false,
  showGrain = true,
  scale = 1,
  interactive = false,
  onUpdateSlide,
  exportMode = false,
  canvasRef
}) => {
  // Theme Variables
  const isDark = slide.theme === "dark";
  const isEspresso = slide.theme === "espresso";
  const isCobalt = slide.theme === "cobalt";
  const isBlueprint = slide.theme === "blueprint";
  const isViolet = slide.theme === "violet";
  const isLime = slide.theme === "lime";
  const isYellowMemo = slide.theme === "yellow-memo";
  const isSand2 = slide.theme === "sand-2";
  const isSand3 = slide.theme === "sand-3";

  let bgColor = "#FBF8F1"; // sand-1 default
  let textColor = "#1A1612"; // ink-1
  let bodyColor = "#3D352D"; // ink-2
  let metaColor = "#6B6055"; // ink-3
  let borderColor = "rgba(26, 22, 18, 0.08)";
  let cardBg = "#FFFFFF";

  if (isBlueprint) {
    bgColor = "#0A58F6";
    textColor = "#FFFFFF";
    bodyColor = "rgba(255, 255, 255, 0.92)";
    metaColor = "rgba(255, 255, 255, 0.65)";
    borderColor = "rgba(255, 255, 255, 0.2)";
    cardBg = "#FFFFFF";
  } else if (isEspresso) {
    bgColor = "#1B110B"; // Asign Discover chocolate
    textColor = "#FAF7F2";
    bodyColor = "rgba(250, 247, 242, 0.82)";
    metaColor = "rgba(250, 247, 242, 0.55)";
    borderColor = "rgba(250, 247, 242, 0.12)";
    cardBg = "#261A13";
  } else if (isCobalt) {
    bgColor = "#293BAE";
    textColor = "#FFFFFF";
    bodyColor = "rgba(255, 255, 255, 0.88)";
    metaColor = "rgba(255, 255, 255, 0.60)";
    borderColor = "rgba(255, 255, 255, 0.18)";
    cardBg = "#394BC4";
  } else if (isDark) {
    bgColor = "#1A1612";
    textColor = "#FBF8F1";
    bodyColor = "rgba(251, 248, 241, 0.78)";
    metaColor = "rgba(251, 248, 241, 0.50)";
    borderColor = "rgba(251, 248, 241, 0.14)";
    cardBg = "#2A231C";
  } else if (isViolet) {
    bgColor = "#EDE5F4"; // Soft Lavender
    textColor = "#1A1612";
    bodyColor = "#3D352D";
    metaColor = "#6B6055";
    borderColor = "rgba(185, 161, 213, 0.3)";
    cardBg = "#FFFFFF";
  } else if (isLime) {
    bgColor = "#EFF3D3"; // Pigment Lime
    textColor = "#1A1612";
    bodyColor = "#3D352D";
    metaColor = "#6B6055";
    borderColor = "rgba(197, 214, 91, 0.35)";
    cardBg = "#FFFFFF";
  } else if (isYellowMemo) {
    bgColor = "#FAF8DC"; // Canvas Yellow
    textColor = "#1A1612";
    bodyColor = "#3D352D";
    metaColor = "#6B6055";
    borderColor = "rgba(243, 239, 174, 0.5)";
    cardBg = "#FFFFFF";
  } else if (isSand2) {
    bgColor = "#F5F0E6";
    cardBg = "#FFFFFF";
  } else if (isSand3) {
    bgColor = "#EDE5D3";
    cardBg = "#FBF8F1";
  }

  // Active highlight color chosen by user or derived
  const activeHighlightColor = slide.highlightColor || (isBlueprint ? "#FFD600" : isDark || isEspresso ? "#E96842" : "#FF2E93");
  const primaryImage = slide.images && slide.images.length > 0 ? slide.images[0] : null;

  // ── ACTIVE TYPOGRAPHY CLASS RESOLVER ────────────────────────────
  // Resolves directly when user changes typography style in editor panel!
  const activeFont = slide.fontFamilyStyle || (
    slide.layout === "sticky_memo" ? "marker" :
    slide.layout === "bold_typography_hook" || slide.layout === "electric_quote" ? "sans" :
    "serif"
  );

  const headlineFontClass =
    activeFont === "sans"
      ? "font-ui font-black tracking-tight"
      : activeFont === "marker"
      ? "font-hand font-bold tracking-normal"
      : "font-display font-medium tracking-tight";

  const bodyFontClass =
    activeFont === "sans"
      ? "font-ui font-normal"
      : activeFont === "marker"
      ? "font-hand text-2xl font-bold"
      : "font-body font-normal";

  return (
    <div
      style={{
        width: 1080 * scale,
        height: 1350 * scale,
        position: "relative",
        overflow: "hidden"
      }}
      className="select-none transition-all duration-150 ease-out"
    >
      <div
        ref={canvasRef}
        id={`slide-export-${slide.slideIndex}`}
        style={{
          width: 1080,
          height: 1350,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          backgroundColor: isBlueprint ? "#0A58F6" : bgColor,
          color: textColor
        }}
        className={`relative flex flex-col justify-between overflow-hidden p-16 box-border ${
          isBlueprint ? "bg-blueprint-grid" : ""
        } ${showGrain && !isBlueprint ? "paper-grain" : ""}`}
      >
        {/* Instagram Safe Area Overlay Guides */}
        {showSafeAreas && !exportMode && (
          <div className="absolute inset-0 pointer-events-none z-50">
            <div className="absolute top-0 left-0 right-0 h-[120px] bg-red-500/10 border-b border-red-500/30 flex items-center justify-between px-8 text-red-700 text-xs font-mono uppercase tracking-widest">
              <span>Instagram Header Safe Area (120px)</span>
              <span>Keep Clean</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[160px] bg-red-500/10 border-t border-red-500/30 flex items-center justify-between px-8 text-red-700 text-xs font-mono uppercase tracking-widest">
              <span>Instagram Action Bar Safe Area (160px)</span>
              <span>Avoid Vital Text</span>
            </div>
          </div>
        )}

        {/* ── HEADER ROW ───────────────────────────────────────── */}
        <header className="relative z-20 flex items-center justify-between border-b pb-6" style={{ borderColor }}>
          <div className="flex items-center gap-3">
            <span
              className="font-serif font-black tracking-widest text-lg"
              style={{ color: isBlueprint ? "#FFD600" : isDark || isEspresso ? "#FFFFFF" : "#293BAE" }}
            >
              SAPGRAIN
            </span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: borderColor }} />
            <span
              className="text-xs uppercase tracking-[0.25em] font-semibold font-mono"
              style={{ color: metaColor }}
            >
              {slide.eyebrow || "THE IDEA"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {slide.accentData?.regionalText && (
              <span
                className="font-malayalam text-xs tracking-wider px-2.5 py-1 rounded-sm border"
                style={{
                  color: metaColor,
                  borderColor: borderColor,
                  backgroundColor: "rgba(255,255,255,0.08)"
                }}
              >
                {slide.accentData.regionalText}
              </span>
            )}
            <span
              className="tnum font-mono text-sm tracking-widest font-semibold px-3 py-1 rounded"
              style={{
                color: textColor,
                backgroundColor: isBlueprint ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.05)"
              }}
            >
              {String(slide.slideIndex).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
            </span>
          </div>
        </header>

        {/* ── MAIN CONTENT BY LAYOUT ───────────────────────────── */}
        <main className="relative z-20 flex-1 flex flex-col justify-center my-6">

          {/* 1. BOLD HIGH-VOLTAGE HOOK (As in Image 5 & 2) */}
          {slide.layout === "bold_typography_hook" && (
            <div className="flex flex-col justify-between h-full py-8 space-y-8">
              <div className="space-y-6 max-w-3xl">
                <span className="text-xs font-mono uppercase tracking-[0.3em] font-bold" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "THE QUESTION"}
                </span>
                <h1 className={`text-7xl lg:text-8xl leading-[1.08] tracking-tight uppercase ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                {slide.body && (
                  <p className={`text-3xl leading-relaxed font-medium mt-4 ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>

              {/* Pill Button CTA */}
              <div className="pt-6">
                <span
                  className="px-8 py-4 rounded-full text-sm uppercase tracking-widest font-bold inline-flex items-center gap-2 shadow-lg font-mono"
                  style={{
                    backgroundColor: isBlueprint ? "#FFFFFF" : activeHighlightColor,
                    color: isBlueprint ? "#0A58F6" : "#FFFFFF"
                  }}
                >
                  <span>{slide.accentData?.pillCta?.text || "Swipe through the walls →"}</span>
                </span>
              </div>
            </div>
          )}

          {/* 2. ELECTRIC PULL QUOTE & PILL CTA (As in Image 1 & 4) */}
          {slide.layout === "electric_quote" && (
            <div className="flex flex-col justify-between h-full py-6 space-y-8">
              <div className="space-y-6">
                {slide.body && (
                  <p className={`text-2xl lg:text-3xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
                <div className="w-16 h-1 rounded-full" style={{ backgroundColor: activeHighlightColor }} />

                {/* Big Bold Quotation */}
                <h2 className={`text-5xl lg:text-6xl leading-[1.18] tracking-tight ${headlineFontClass}`}>
                  “<HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />”
                </h2>

                {slide.accentData?.quoteAuthor && (
                  <p className="text-lg font-mono font-medium text-stone-500">
                    — {slide.accentData.quoteAuthor}
                    {slide.accentData.quoteRole && <span className="opacity-70 font-normal">, {slide.accentData.quoteRole}</span>}
                  </p>
                )}
              </div>

              {/* Pill Action Button */}
              <div>
                <span
                  className="px-6 py-3 rounded-full border text-xs font-mono uppercase tracking-widest font-semibold inline-flex items-center gap-2 transition-all shadow-xs"
                  style={{
                    borderColor: activeHighlightColor,
                    color: activeHighlightColor,
                    backgroundColor: `${activeHighlightColor}15`
                  }}
                >
                  <span>{slide.accentData?.pillCta?.text || "Now, the artists →"}</span>
                </span>
              </div>
            </div>
          )}

          {/* 3. STICKY MEMO / STUDIO NOTE (As in Images 6 & 7) */}
          {slide.layout === "sticky_memo" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              {/* Top Big Post-It Note */}
              <div
                className="w-full max-w-xl mx-auto p-10 rounded-sm sticky-shadow sticky-tilt border border-yellow-200"
                style={{ backgroundColor: "#F3EFAE", color: "#1A1612" }}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-4 h-4 rounded-full bg-red-800/80 shadow-inner" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500">
                    SAPGRAIN STUDIO NOTE
                  </span>
                </div>
                <h2 className={`text-5xl lg:text-6xl leading-[1.15] text-stone-900 ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor="#E96842"
                    highlightClassName="underline decoration-2"
                  />
                </h2>
              </div>

              {/* Bottom Contrast Cards */}
              <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto w-full pt-4">
                <div className="bg-white p-6 rounded-lg shadow-md border border-stone-200 sticky-tilt">
                  <p className={`text-2xl leading-snug text-stone-900 ${bodyFontClass}`}>
                    {slide.body || "Keeping ideas in a notebook keeps them there forever."}
                  </p>
                </div>

                <div
                  className="p-6 rounded-lg sticky-shadow sticky-tilt-right border border-yellow-200"
                  style={{ backgroundColor: "#FAF8DC" }}
                >
                  <p className={`text-2xl leading-snug text-stone-900 ${bodyFontClass}`}>
                    {slide.accentData?.statLabel || "Having it on a sticky note means you can use it."}
                  </p>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#2D6B5E] font-bold block mt-2">
                    ACTIVE STAGE →
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 4. GALLERY FLOATING CARD (As in ASIGN Discover Images 8, 9, 10) */}
          {slide.layout === "gallery_floating_card" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="grid grid-cols-2 gap-10 items-center h-full">
                {/* Left Description Column */}
                <div className="space-y-6 text-[#FAF7F2]">
                  <span className="text-xs font-mono uppercase tracking-[0.3em] font-semibold text-[#E96842]">
                    DISCOVER ESSAY
                  </span>
                  <h2 className={`text-5xl leading-[1.15] ${headlineFontClass}`}>
                    <HighlightText
                      text={slide.headline}
                      highlight={slide.highlight}
                      highlightColor={activeHighlightColor}
                      highlightClassName={headlineFontClass}
                    />
                  </h2>
                  <div className="w-16 h-[1.5px] bg-[#E96842]" />
                  {slide.body && (
                    <p className={`text-xl leading-relaxed opacity-85 ${bodyFontClass}`}>
                      {slide.body}
                    </p>
                  )}

                  <div className="pt-2">
                    <span className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-mono tracking-widest uppercase inline-block">
                      {slide.accentData?.pillCta?.text || "asign.art"}
                    </span>
                  </div>
                </div>

                {/* Right Floating Mobile Screen / Placard Mockup */}
                <div className="h-[680px] rounded-2xl bg-white p-5 shadow-2xl border border-stone-200 text-[#1A1612] flex flex-col justify-between overflow-hidden">
                  {primaryImage ? (
                    <div className="h-[360px] rounded-lg overflow-hidden relative shadow-inner">
                      <img
                        src={primaryImage.url}
                        alt={slide.headline}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-[360px] rounded-lg bg-stone-100 flex items-center justify-center text-stone-400">
                      Artwork Presentation
                    </div>
                  )}

                  <div className="p-3 space-y-2">
                    <h3 className={`text-2xl leading-snug ${headlineFontClass}`}>
                      {slide.accentData?.artworkMeta?.title || slide.headline}
                    </h3>
                    <p className="font-ui text-xs text-stone-600 line-clamp-3">
                      {slide.body || "Long before synthetic paint tubes, artists needed something to bind powdered pigments into workable paint."}
                    </p>
                  </div>

                  <div className="pt-3 border-t flex justify-between items-center text-[10px] font-mono text-stone-400 uppercase">
                    <span>Field Collection</span>
                    <span>1 min read</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. HOOK / EDITORIAL OPENING */}
          {slide.layout === "hook" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-4">
                <span
                  className="text-xs uppercase tracking-[0.3em] font-bold font-mono"
                  style={{ color: activeHighlightColor }}
                >
                  THE SHOW · CONTEMPORARY ARCHIVE
                </span>
                <h1 className={`text-6xl leading-[1.12] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                {slide.body && (
                  <p className={`text-2xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>

              {primaryImage && (
                <div
                  className="w-full h-[460px] rounded-lg overflow-hidden relative shadow-lg border"
                  style={{ borderColor }}
                >
                  <img
                    src={primaryImage.url}
                    alt={primaryImage.caption || slide.headline}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: `${primaryImage.focalX ?? 50}% ${primaryImage.focalY ?? 50}%`
                    }}
                  />
                  {primaryImage.caption && (
                    <div className="absolute bottom-3 left-4 bg-black/70 backdrop-blur-sm px-3 py-1 text-[11px] font-mono tracking-widest text-[#FBF8F1] uppercase rounded">
                      {primaryImage.caption}
                    </div>
                  )}
                </div>
              )}

              {/* Pill Button */}
              <div>
                <span
                  className="px-6 py-2.5 rounded-full border text-xs font-mono uppercase tracking-widest font-semibold inline-flex items-center gap-1.5 shadow-xs"
                  style={{
                    borderColor: activeHighlightColor,
                    color: activeHighlightColor,
                    backgroundColor: `${activeHighlightColor}15`
                  }}
                >
                  <span>{slide.accentData?.pillCta?.text || "What's the idea? →"}</span>
                </span>
              </div>
            </div>
          )}

          {/* 6. COVER FULL IMAGE */}
          {slide.layout === "cover_full_image" && (
            <div className="absolute inset-[-4rem] flex flex-col justify-end p-20 z-0">
              {primaryImage ? (
                <>
                  <img
                    src={primaryImage.url}
                    alt={slide.headline}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      objectPosition: `${primaryImage.focalX ?? 50}% ${primaryImage.focalY ?? 50}%`
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#110E0B] via-[#110E0B]/75 to-transparent" />
                </>
              ) : (
                <div className="absolute inset-0 bg-[#1A1612]" />
              )}
              <div className="relative z-10 space-y-6 text-[#FBF8F1] max-w-3xl mb-12">
                <span
                  className="text-xs uppercase tracking-[0.3em] font-semibold px-3 py-1 rounded inline-block font-mono"
                  style={{ backgroundColor: `${activeHighlightColor}30`, color: activeHighlightColor }}
                >
                  COVER FEATURE
                </span>
                <h1 className={`text-6xl leading-[1.1] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                {slide.body && (
                  <p className={`text-2xl leading-relaxed text-[#FBF8F1]/85 max-w-xl ${bodyFontClass}`}>
                    {slide.body}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 7. COVER EDITORIAL HEADLINE */}
          {slide.layout === "cover_editorial_headline" && (
            <div className="flex flex-col justify-between h-full py-6 space-y-8">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  SAPGRAIN MONOGRAPH
                </span>
                <h1 className={`text-7xl leading-[1.08] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                {slide.body && (
                  <p className={`text-2xl leading-relaxed max-w-2xl ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>

              {primaryImage && (
                <div className="relative h-[420px] rounded-lg border overflow-hidden shadow-lg" style={{ borderColor }}>
                  <img src={primaryImage.url} alt={slide.headline} className="w-full h-full object-cover" />
                  <div className="absolute top-4 right-4">
                    <WaxSeal size={44} color={activeHighlightColor} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 8. FACT / BOLD STAT */}
          {slide.layout === "fact" && (
            <div className="flex flex-col justify-center items-center h-full text-center px-8 space-y-10">
              <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                HISTORICAL MEASURE & SCALE
              </span>

              <div
                className="py-8 px-14 rounded-2xl border shadow-lg inline-block"
                style={{ backgroundColor: cardBg, borderColor }}
              >
                <span
                  className="tnum text-8xl font-black block tracking-tight font-ui"
                  style={{ color: activeHighlightColor }}
                >
                  {slide.accentData?.statNumber || "400+"}
                </span>
                {slide.accentData?.statLabel && (
                  <span className="text-sm uppercase tracking-[0.2em] font-semibold block mt-3 font-mono" style={{ color: metaColor }}>
                    {slide.accentData.statLabel}
                  </span>
                )}
              </div>

              <h2 className={`text-5xl leading-[1.2] max-w-2xl ${headlineFontClass}`}>
                <HighlightText
                  text={slide.headline}
                  highlight={slide.highlight}
                  highlightColor={activeHighlightColor}
                  highlightClassName={headlineFontClass}
                />
              </h2>

              {slide.body && (
                <p className={`text-2xl leading-relaxed max-w-xl ${bodyFontClass}`} style={{ color: bodyColor }}>
                  {slide.body}
                </p>
              )}
            </div>
          )}

          {/* 9. NARRATIVE TEXT / STANDARD CONTENT */}
          {slide.layout === "text" && (
            <div className="flex flex-col justify-between h-full py-6 space-y-6">
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  THE NARRATIVE
                </span>
                <h2 className={`text-5xl leading-[1.18] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
                <div
                  className="p-8 rounded-xl border shadow-sm"
                  style={{ backgroundColor: cardBg, borderColor }}
                >
                  <p className={`text-2xl leading-[1.7] ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                </div>
              </div>

              {primaryImage && (
                <div className="h-[320px] rounded-lg overflow-hidden border relative shadow-md" style={{ borderColor }}>
                  <img src={primaryImage.url} alt={slide.headline} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          )}

          {/* 10. TURNING POINT DARK */}
          {slide.layout === "dark" && (
            <div className="flex flex-col justify-center items-start h-full max-w-3xl space-y-10 text-[#FBF8F1]">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activeHighlightColor }} />
                <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  TURNING POINT · THE PHILOSOPHY
                </span>
              </div>

              <h2 className={`text-6xl leading-[1.12] ${headlineFontClass}`}>
                <HighlightText
                  text={slide.headline}
                  highlight={slide.highlight}
                  highlightColor={activeHighlightColor}
                  highlightClassName={headlineFontClass}
                />
              </h2>

              <div className="w-24 h-[2px]" style={{ backgroundColor: activeHighlightColor }} />

              {slide.body && (
                <p className={`text-3xl leading-[1.6] text-white/85 ${bodyFontClass}`}>
                  {slide.body}
                </p>
              )}
            </div>
          )}

          {/* 11. CLOSING / CTA SLIDES */}
          {(slide.layout === "close" ||
            slide.layout === "close_artist_cta" ||
            slide.layout === "close_explore_cta" ||
            slide.layout === "close_product_cta" ||
            slide.layout === "close_workshop_cta" ||
            slide.layout === "close_brand_imprint") && (
            <div className="flex flex-col justify-center items-center h-full text-center max-w-2xl mx-auto space-y-10">
              <WaxSeal size={68} color={activeHighlightColor} />

              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  SAPGRAIN · DISCOVER
                </span>
                <h2 className={`text-5xl leading-tight ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
              </div>

              {slide.body && (
                <p className={`text-2xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                  {slide.body}
                </p>
              )}

              {/* Action Buttons: Solid and Outline */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <div
                  className="px-8 py-4 rounded-full font-mono text-sm uppercase tracking-wider font-bold shadow-lg"
                  style={{
                    backgroundColor: activeHighlightColor,
                    color: "#FFFFFF"
                  }}
                >
                  {slide.accentData?.ctaText || "Explore at sapgrain.com"}
                </div>
                <div className="px-6 py-4 rounded-full border border-stone-300 font-mono text-xs uppercase tracking-wider font-semibold text-stone-600">
                  Save & share ↗
                </div>
              </div>
            </div>
          )}
        </main>

        {/* ── FOOTER ROW WITH PAGINATION DOTS ──────────────────── */}
        <footer className="relative z-20 flex items-center justify-between border-t pt-5" style={{ borderColor }}>
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono uppercase tracking-[0.2em]"
              style={{ color: metaColor }}
            >
              SAPGRAIN.COM
            </span>
          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <span
                key={idx}
                className={`rounded-full transition-all ${
                  idx + 1 === slide.slideIndex
                    ? "w-2.5 h-2.5 shadow-xs"
                    : "w-1.5 h-1.5 opacity-40"
                }`}
                style={{
                  backgroundColor: idx + 1 === slide.slideIndex ? (isBlueprint ? "#FFD600" : activeHighlightColor) : (isBlueprint ? "#FFFFFF" : textColor)
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono uppercase tracking-[0.25em]"
              style={{ color: metaColor }}
            >
              SWIPE →
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
