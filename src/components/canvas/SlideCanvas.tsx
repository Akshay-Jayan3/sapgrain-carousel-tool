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

  // Helper to render responsive, zoomable, focal-point-aligned images
  const renderImage = (
    img: typeof primaryImage,
    containerClasses: string,
    aspectStyle?: React.CSSProperties
  ) => {
    if (!img) return null;
    return (
      <div
        className={`relative overflow-hidden ${containerClasses}`}
        style={aspectStyle}
      >
        <img
          src={img.url}
          alt={img.caption || slide.headline}
          className="w-full h-full"
          style={{
            objectFit: img.fit || "cover",
            objectPosition: `${img.focalX ?? 50}% ${img.focalY ?? 50}%`,
            transform: img.zoom && img.zoom !== 1 ? `scale(${img.zoom})` : undefined,
            transformOrigin: `${img.focalX ?? 50}% ${img.focalY ?? 50}%`
          }}
        />
        {img.caption && (
          <div className="absolute bottom-3 left-3 max-w-[85%] bg-black/75 backdrop-blur-xs px-2.5 py-1 text-[11px] font-mono tracking-wider text-[#FAF7F2] uppercase rounded truncate shadow-xs">
            {img.caption}
          </div>
        )}
      </div>
    );
  };

  const isFullBleed = (slide.layout === "cover_full_image" || slide.layout === "content_full_width_image") && !!primaryImage;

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
        } ${showGrain && !isBlueprint && !isFullBleed ? "paper-grain" : ""}`}
      >
        {/* Full-Bleed Background Photograph: Covers entire 1080x1350 canvas with zero clipping */}
        {isFullBleed && primaryImage && (
          <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
            <img
              src={primaryImage.url}
              alt={slide.headline}
              className="w-full h-full"
              style={{
                objectFit: primaryImage.fit || "cover",
                objectPosition: `${primaryImage.focalX ?? 50}% ${primaryImage.focalY ?? 50}%`,
                transform: primaryImage.zoom && primaryImage.zoom !== 1 ? `scale(${primaryImage.zoom})` : undefined,
                transformOrigin: `${primaryImage.focalX ?? 50}% ${primaryImage.focalY ?? 50}%`
              }}
            />
            {/* Top scrim: guarantees publication masthead and page count are 100% visible */}
            <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#0E0C0A]/95 via-[#0E0C0A]/60 to-transparent pointer-events-none" />
            {/* Bottom scrim: guarantees headline, body prose, and pill CTA are 100% readable */}
            <div className="absolute bottom-0 inset-x-0 h-[760px] bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/85 to-transparent pointer-events-none" />
          </div>
        )}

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
        <header
          className="relative z-20 flex items-center justify-between border-b pb-6"
          style={{ borderColor: isFullBleed ? "rgba(255,255,255,0.2)" : borderColor }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-serif font-black tracking-widest text-lg"
              style={{
                color: isFullBleed
                  ? "#FFFFFF"
                  : isBlueprint
                  ? "#FFD600"
                  : isDark || isEspresso
                  ? "#FFFFFF"
                  : "#293BAE"
              }}
            >
              SAPGRAIN
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: isFullBleed ? "rgba(255,255,255,0.35)" : borderColor }}
            />
            <span
              className="text-xs uppercase tracking-[0.25em] font-semibold font-mono"
              style={{ color: isFullBleed ? "rgba(255,255,255,0.85)" : metaColor }}
            >
              {slide.eyebrow || "THE IDEA"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {slide.accentData?.regionalText && (
              <span
                className="font-malayalam text-xs tracking-wider px-2.5 py-1 rounded-sm border"
                style={{
                  color: isFullBleed ? "#FFFFFF" : metaColor,
                  borderColor: isFullBleed ? "rgba(255,255,255,0.25)" : borderColor,
                  backgroundColor: isFullBleed ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)"
                }}
              >
                {slide.accentData.regionalText}
              </span>
            )}
            <span
              className="tnum font-mono text-sm tracking-widest font-semibold px-3 py-1 rounded"
              style={{
                color: isFullBleed ? "#FFFFFF" : textColor,
                backgroundColor: isFullBleed
                  ? "rgba(255,255,255,0.18)"
                  : isBlueprint
                  ? "rgba(255,255,255,0.15)"
                  : "rgba(0,0,0,0.05)"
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
            <div className="flex flex-col justify-between h-full py-2 space-y-4">
              <div className="space-y-3">
                <span
                  className="text-xs uppercase tracking-[0.3em] font-bold font-mono"
                  style={{ color: activeHighlightColor }}
                >
                  {slide.eyebrow || "THE SHOW · CONTEMPORARY ARCHIVE"}
                </span>
                <h1 className={`text-5xl lg:text-6xl leading-[1.12] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                {slide.body && (
                  <p className={`text-xl lg:text-2xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>

              {primaryImage && (
                renderImage(
                  primaryImage,
                  "w-full h-[440px] rounded-xl shadow-lg border",
                  { borderColor }
                )
              )}

              {/* Pill Button */}
              {slide.accentData?.pillCta?.text && (
                <div>
                  <span
                    className="px-6 py-2.5 rounded-full border text-xs font-mono uppercase tracking-widest font-semibold inline-flex items-center gap-1.5 shadow-xs"
                    style={{
                      borderColor: activeHighlightColor,
                      color: activeHighlightColor,
                      backgroundColor: `${activeHighlightColor}15`
                    }}
                  >
                    <span>{slide.accentData.pillCta.text}</span>
                  </span>
                </div>
              )}
            </div>
          )}

          {/* 6. COVER FULL IMAGE (Background is rendered at canvas root, text placed cleanly at bottom) */}
          {slide.layout === "cover_full_image" && (
            <div className="flex flex-col justify-end h-full pb-8 space-y-6 text-[#FBF8F1] max-w-3xl">
              <span
                className="text-xs uppercase tracking-[0.3em] font-bold px-3 py-1 rounded inline-block font-mono w-fit"
                style={{ backgroundColor: `${activeHighlightColor}35`, color: activeHighlightColor }}
              >
                {slide.eyebrow || "COVER FEATURE"}
              </span>
              <h1 className={`text-6xl lg:text-7xl leading-[1.08] ${headlineFontClass}`}>
                <HighlightText
                  text={slide.headline}
                  highlight={slide.highlight}
                  highlightColor={activeHighlightColor}
                  highlightClassName={headlineFontClass}
                />
              </h1>
              {slide.body && (
                <p className={`text-2xl leading-relaxed text-[#FBF8F1]/90 max-w-2xl ${bodyFontClass}`}>
                  {slide.body}
                </p>
              )}
              {slide.accentData?.pillCta?.text && (
                <div className="pt-2">
                  <span
                    className="px-6 py-3 rounded-full text-xs font-mono uppercase tracking-widest font-bold inline-flex items-center gap-2 shadow-lg"
                    style={{
                      backgroundColor: activeHighlightColor,
                      color: "#FFFFFF"
                    }}
                  >
                    <span>{slide.accentData.pillCta.text}</span>
                  </span>
                </div>
              )}
            </div>
          )}

          {/* 7. COVER EDITORIAL HEADLINE */}
          {slide.layout === "cover_editorial_headline" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "SAPGRAIN MONOGRAPH"}
                </span>
                <h1 className={`text-6xl lg:text-7xl leading-[1.08] ${headlineFontClass}`}>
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
                <div className="relative">
                  {renderImage(
                    primaryImage,
                    "h-[420px] rounded-xl border shadow-lg",
                    { borderColor }
                  )}
                  <div className="absolute top-4 right-4 z-10">
                    <WaxSeal size={44} color={activeHighlightColor} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 8. COVER SPLIT / CONTENT SPLIT (Side-by-side balanced composition) */}
          {(slide.layout === "cover_split" || slide.layout === "content_split") && (
            <div className="grid grid-cols-2 gap-8 items-center h-full py-4">
              {primaryImage ? (
                renderImage(
                  primaryImage,
                  "h-[760px] w-full rounded-2xl shadow-xl border",
                  { borderColor }
                )
              ) : (
                <div
                  className="h-[760px] w-full rounded-2xl border-2 border-dashed flex items-center justify-center font-mono text-xs uppercase tracking-widest"
                  style={{ borderColor, color: metaColor }}
                >
                  Attach Image in Sidebar
                </div>
              )}

              <div className="flex flex-col justify-center space-y-6">
                <span
                  className="text-xs uppercase tracking-[0.25em] font-bold font-mono"
                  style={{ color: activeHighlightColor }}
                >
                  {slide.eyebrow || "EDITORIAL FEATURE"}
                </span>
                <h1 className={`text-5xl leading-[1.14] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h1>
                <div className="w-16 h-1 rounded-full" style={{ backgroundColor: activeHighlightColor }} />
                {slide.body && (
                  <p className={`text-xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
                {slide.accentData?.pillCta?.text && (
                  <div className="pt-2">
                    <span
                      className="px-6 py-3 rounded-full border text-xs font-mono uppercase tracking-widest font-bold inline-block shadow-xs"
                      style={{
                        borderColor: activeHighlightColor,
                        color: activeHighlightColor,
                        backgroundColor: `${activeHighlightColor}12`
                      }}
                    >
                      {slide.accentData.pillCta.text}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 9. CONTENT IMAGE WITH SUPPORTING TEXT */}
          {slide.layout === "content_image_text" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              {primaryImage ? (
                renderImage(
                  primaryImage,
                  "w-full h-[520px] rounded-xl shadow-lg border",
                  { borderColor }
                )
              ) : (
                <div
                  className="w-full h-[520px] rounded-xl border-2 border-dashed flex items-center justify-center font-mono text-xs uppercase tracking-widest"
                  style={{ borderColor, color: metaColor }}
                >
                  Select Photograph in Sidebar
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeHighlightColor }} />
                  <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                    {slide.eyebrow || "MATERIAL CULTURE"}
                  </span>
                </div>
                <h2 className={`text-4xl lg:text-5xl leading-tight ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
                {slide.body && (
                  <p className={`text-xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 10. CONTENT FULL WIDTH IMAGE (Atmospheric photo with floating caption placard) */}
          {slide.layout === "content_full_width_image" && (
            <div className="flex flex-col justify-end h-full pb-4">
              <div
                className="p-8 rounded-xl backdrop-blur-md border shadow-2xl space-y-3 max-w-2xl"
                style={{
                  backgroundColor: "rgba(14, 12, 10, 0.85)",
                  borderColor: "rgba(255, 255, 255, 0.15)",
                  color: "#FAF7F2"
                }}
              >
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#E96842] font-bold block">
                  {slide.eyebrow || "GALLERY EXHIBITION"}
                </span>
                <h2 className={`text-4xl leading-snug ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
                {slide.body && (
                  <p className={`text-lg leading-relaxed text-[#FAF7F2]/80 ${bodyFontClass}`}>
                    {slide.body}
                  </p>
                )}
                {primaryImage?.caption && (
                  <span className="text-xs font-mono tracking-wider opacity-60 block pt-1 border-t border-white/10">
                    {primaryImage.caption}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 11. ARTWORK SHOWCASE / PRODUCT FEATURE (Museum Matting Frame) */}
          {(slide.layout === "content_artwork_showcase" || slide.layout === "content_product_feature") && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "STUDIO OBJECT"}
                </span>
                <h2 className={`text-4xl leading-tight ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
              </div>

              {primaryImage ? (
                <div className="p-4 bg-white rounded-2xl shadow-xl border border-stone-200/80">
                  {renderImage(
                    primaryImage,
                    "w-full h-[500px] rounded-xl shadow-inner",
                    {}
                  )}
                  <div className="pt-3 flex justify-between items-center text-xs font-mono text-stone-600">
                    <span className="font-bold text-stone-900">{slide.accentData?.artworkMeta?.title || primaryImage.caption || "Archival Specimen"}</span>
                    <span>{slide.accentData?.artworkMeta?.year || "Sapgrain Edition"}</span>
                  </div>
                </div>
              ) : null}

              {slide.body && (
                <p className={`text-lg leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                  {slide.body}
                </p>
              )}
            </div>
          )}

          {/* 12. FACT / BOLD STAT */}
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

          {/* 13. NARRATIVE TEXT / STANDARD CONTENT */}
          {slide.layout === "text" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "THE NARRATIVE"}
                </span>
                <h2 className={`text-4xl lg:text-5xl leading-[1.18] ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
                <div
                  className="p-6 rounded-xl border shadow-xs"
                  style={{ backgroundColor: cardBg, borderColor }}
                >
                  <p className={`text-xl lg:text-2xl leading-[1.7] ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                </div>
              </div>

              {primaryImage && (
                renderImage(
                  primaryImage,
                  "h-[340px] rounded-xl overflow-hidden border shadow-md",
                  { borderColor }
                )
              )}
            </div>
          )}

          {/* 14. QUOTE / SPOKEN WORDS */}
          {slide.layout === "quote" && (
            <div className="flex flex-col justify-center items-center h-full max-w-3xl mx-auto text-center space-y-8 py-8">
              <WaxSeal size={54} color={activeHighlightColor} />
              <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                {slide.eyebrow || "SPOKEN WORDS"}
              </span>
              <blockquote className="text-5xl lg:text-6xl leading-[1.2] italic font-serif">
                “<HighlightText
                  text={slide.headline}
                  highlight={slide.highlight}
                  highlightColor={activeHighlightColor}
                  highlightClassName={headlineFontClass}
                />”
              </blockquote>
              {slide.accentData?.quoteAuthor && (
                <div className="space-y-1">
                  <p className="font-mono text-base font-bold tracking-wide" style={{ color: textColor }}>
                    {slide.accentData.quoteAuthor}
                  </p>
                  {slide.accentData.quoteRole && (
                    <p className="font-mono text-xs uppercase tracking-widest opacity-60" style={{ color: metaColor }}>
                      {slide.accentData.quoteRole}
                    </p>
                  )}
                </div>
              )}
              {slide.body && (
                <p className={`text-xl leading-relaxed max-w-xl opacity-80 ${bodyFontClass}`} style={{ color: bodyColor }}>
                  {slide.body}
                </p>
              )}
            </div>
          )}

          {/* 15. NUMBERED PRINCIPLES OR COVER */}
          {(slide.layout === "cover_numbered" || slide.layout === "content_numbered") && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="flex items-start gap-6">
                <span className="text-8xl font-black font-ui leading-none tracking-tighter" style={{ color: activeHighlightColor }}>
                  {slide.accentData?.statNumber || "01"}
                </span>
                <div className="space-y-2 pt-2">
                  <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: metaColor }}>
                    {slide.eyebrow || "CORE PRINCIPLE"}
                  </span>
                  <h2 className={`text-4xl lg:text-5xl leading-tight ${headlineFontClass}`}>
                    <HighlightText
                      text={slide.headline}
                      highlight={slide.highlight}
                      highlightColor={activeHighlightColor}
                      highlightClassName={headlineFontClass}
                    />
                  </h2>
                </div>
              </div>

              {primaryImage && (
                renderImage(
                  primaryImage,
                  "w-full h-[460px] rounded-xl shadow-lg border",
                  { borderColor }
                )
              )}

              {slide.body && (
                <div className="p-6 rounded-xl border bg-white/60 backdrop-blur-xs" style={{ borderColor }}>
                  <p className={`text-xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 16. LARGE TEXT / MINIMAL TYPOGRAPHY */}
          {(slide.layout === "content_large_text" || slide.layout === "cover_minimal_typography") && (
            <div className="flex flex-col justify-center h-full max-w-3xl space-y-8 py-6">
              <span className="text-xs uppercase tracking-[0.3em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                {slide.eyebrow || "CONTEMPLATION"}
              </span>
              <h2 className={`text-6xl lg:text-7xl leading-[1.12] tracking-tight ${headlineFontClass}`}>
                <HighlightText
                  text={slide.headline}
                  highlight={slide.highlight}
                  highlightColor={activeHighlightColor}
                  highlightClassName={headlineFontClass}
                />
              </h2>
              <div className="w-20 h-1.5 rounded-full" style={{ backgroundColor: activeHighlightColor }} />
              {slide.body && (
                <p className={`text-2xl lg:text-3xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                  {slide.body}
                </p>
              )}
            </div>
          )}

          {/* 17. PROCESS STEPS */}
          {slide.layout === "content_process_steps" && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "CRAFT METHODOLOGY"}
                </span>
                <h2 className={`text-4xl leading-tight ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
              </div>

              {primaryImage && (
                renderImage(
                  primaryImage,
                  "w-full h-[360px] rounded-xl shadow-md border",
                  { borderColor }
                )
              )}

              {/* Steps Sequence */}
              <div className="grid grid-cols-3 gap-4">
                {(slide.accentData?.stepItems || [
                  { num: "01", title: "Harvest & Season", desc: "Selecting aged raw fibers" },
                  { num: "02", title: "Pierce & Chisel", desc: "Detailed silhouette perforations" },
                  { num: "03", title: "Oil Lamp Glow", desc: "Illuminated in temple screen" }
                ]).map((s: { num: string; title: string; desc: string }, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl border bg-white/70 backdrop-blur-xs space-y-1.5" style={{ borderColor }}>
                    <span className="text-xs font-mono font-black" style={{ color: activeHighlightColor }}>{s.num}</span>
                    <h4 className="font-ui font-bold text-sm text-stone-900">{s.title}</h4>
                    <p className="font-ui text-xs text-stone-600 leading-snug">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 18. TURNING POINT DARK */}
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

          {/* 19. CLOSING / CTA SLIDES */}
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

          {/* 20. DEFAULT FALLBACK FOR ANY UNMATCHED LAYOUT */}
          {!["bold_typography_hook", "electric_quote", "sticky_memo", "gallery_floating_card", "hook", "cover_full_image", "cover_editorial_headline", "cover_split", "cover_minimal_typography", "cover_numbered", "fact", "text", "quote", "content_image_text", "content_split", "content_full_width_image", "content_large_text", "content_numbered", "content_process_steps", "content_artwork_showcase", "content_product_feature", "dark", "close", "close_artist_cta", "close_explore_cta", "close_product_cta", "close_workshop_cta", "close_brand_imprint"].includes(slide.layout) && (
            <div className="flex flex-col justify-between h-full py-4 space-y-6">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.25em] font-bold font-mono" style={{ color: activeHighlightColor }}>
                  {slide.eyebrow || "EDITORIAL PRESENTATION"}
                </span>
                <h2 className={`text-5xl leading-tight ${headlineFontClass}`}>
                  <HighlightText
                    text={slide.headline}
                    highlight={slide.highlight}
                    highlightColor={activeHighlightColor}
                    highlightClassName={headlineFontClass}
                  />
                </h2>
                {slide.body && (
                  <p className={`text-2xl leading-relaxed ${bodyFontClass}`} style={{ color: bodyColor }}>
                    {slide.body}
                  </p>
                )}
              </div>

              {primaryImage && (
                renderImage(
                  primaryImage,
                  "w-full h-[460px] rounded-xl shadow-lg border",
                  { borderColor }
                )
              )}
            </div>
          )}
        </main>

        {/* ── FOOTER ROW WITH PAGINATION DOTS ──────────────────── */}
        <footer
          className="relative z-20 flex items-center justify-between border-t pt-5"
          style={{ borderColor: isFullBleed ? "rgba(255,255,255,0.2)" : borderColor }}
        >
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono uppercase tracking-[0.2em]"
              style={{ color: isFullBleed ? "rgba(255,255,255,0.75)" : metaColor }}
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
                  backgroundColor:
                    idx + 1 === slide.slideIndex
                      ? isBlueprint
                        ? "#FFD600"
                        : activeHighlightColor
                      : isFullBleed
                      ? "#FFFFFF"
                      : isBlueprint
                      ? "#FFFFFF"
                      : textColor
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono uppercase tracking-[0.25em]"
              style={{ color: isFullBleed ? "rgba(255,255,255,0.75)" : metaColor }}
            >
              SWIPE →
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
