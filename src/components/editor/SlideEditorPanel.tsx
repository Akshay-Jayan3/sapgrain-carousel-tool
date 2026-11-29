import React from "react";
import { SlideData, SlideTheme } from "../../types/carousel";
import { getLayoutDefinition } from "../../data/layoutRegistry";
import { Image as ImageIcon, Layout, Sliders, Type, Trash2, Palette, Sparkles } from "lucide-react";

interface SlideEditorPanelProps {
  slide: SlideData;
  onUpdateSlide: (updated: Partial<SlideData>) => void;
  onOpenLayoutPicker: () => void;
  onOpenAssetLibrary: () => void;
}

export const SlideEditorPanel: React.FC<SlideEditorPanelProps> = ({
  slide,
  onUpdateSlide,
  onOpenLayoutPicker,
  onOpenAssetLibrary
}) => {
  const layoutDef = getLayoutDefinition(slide.layout);
  const primaryImage = slide.images && slide.images.length > 0 ? slide.images[0] : null;

  // Rich creative themes
  const themes: { id: SlideTheme; label: string; bg: string; text: string; isGrid?: boolean }[] = [
    { id: "light", label: "Cream Canvas", bg: "#FBF8F1", text: "#1A1612" },
    { id: "sand-2", label: "Sand Card", bg: "#F5F0E6", text: "#1A1612" },
    { id: "blueprint", label: "Blueprint Grid", bg: "#0A58F6", text: "#FFFFFF", isGrid: true },
    { id: "espresso", label: "Dark Espresso", bg: "#1B110B", text: "#FAF7F2" },
    { id: "cobalt", label: "Klein Cobalt", bg: "#293BAE", text: "#FFFFFF" },
    { id: "violet", label: "Soft Violet", bg: "#EDE5F4", text: "#1A1612" },
    { id: "lime", label: "Pigment Lime", bg: "#EFF3D3", text: "#1A1612" },
    { id: "yellow-memo", label: "Sticky Yellow", bg: "#FAF8DC", text: "#1A1612" },
    { id: "dark", label: "Obsidian Dark", bg: "#1A1612", text: "#FFFFFF" }
  ];

  // Creative Highlight Colors (From reference images & brand specification)
  const highlightColors = [
    { name: "Electric Magenta", hex: "#FF2E93" },
    { name: "Cobalt Blue", hex: "#293BAE" },
    { name: "Vermilion Red", hex: "#E96842" },
    { name: "Pigment Lime", hex: "#C5D65B" },
    { name: "Soft Violet", hex: "#B9A1D5" },
    { name: "Canary Yellow", hex: "#FFD600" },
    { name: "Terracotta Seal", hex: "#7A1D14" }
  ];

  const updateAccent = (key: string, value: any) => {
    onUpdateSlide({
      accentData: {
        ...slide.accentData,
        [key]: value
      }
    });
  };

  const updatePillCta = (text: string) => {
    onUpdateSlide({
      accentData: {
        ...slide.accentData,
        pillCta: {
          text,
          style: "solid"
        }
      }
    });
  };

  return (
    <div className="w-80 lg:w-96 bg-white border-l border-stone-200 flex flex-col h-full overflow-hidden shadow-xs select-none">
      {/* Panel Header */}
      <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 font-semibold">
            Slide #{String(slide.slideIndex).padStart(2, "0")} · Controls
          </span>
          <h3 className="font-display text-base font-bold text-stone-900 truncate max-w-[190px]">
            {layoutDef.name}
          </h3>
        </div>
        <button
          onClick={onOpenLayoutPicker}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-stone-300 text-xs font-mono uppercase tracking-wider hover:border-[#A8541C] hover:text-[#A8541C] transition-colors shadow-2xs"
          title="Switch slide composition"
        >
          <Layout size={13} />
          <span>Layout</span>
        </button>
      </div>

      {/* Fields Form */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin">
        {/* 1. Canvas Theme Palette */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-2 font-bold flex items-center gap-1.5">
            <Palette size={13} className="text-[#A8541C]" />
            <span>Slide Theme & Canvas</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {themes.map((t) => {
              const active = slide.theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onUpdateSlide({ theme: t.id })}
                  className={`p-2 rounded-md border text-center transition-all flex flex-col items-center gap-1 ${
                    active
                      ? "ring-2 ring-[#A8541C] border-[#A8541C] shadow-xs"
                      : "border-stone-200 hover:border-stone-400"
                  }`}
                  style={{ backgroundColor: t.bg }}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/15 shadow-2xs"
                    style={{ backgroundColor: t.bg }}
                  />
                  <span
                    className="text-[10px] font-mono font-semibold truncate max-w-full"
                    style={{ color: t.text }}
                  >
                    {t.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Highlight Color Swatches */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-2 font-bold flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#FF2E93]" />
            <span>Keyword Glow Highlight</span>
          </label>
          <div className="flex items-center gap-2 flex-wrap">
            {highlightColors.map((c) => {
              const isSelected = slide.highlightColor === c.hex;
              return (
                <button
                  key={c.hex}
                  onClick={() => onUpdateSlide({ highlightColor: c.hex })}
                  title={c.name}
                  className={`w-7 h-7 rounded-full border-2 transition-transform shadow-xs ${
                    isSelected ? "ring-2 ring-stone-900 scale-110 border-white" : "border-white hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              );
            })}
          </div>
        </div>

        {/* 3. Typography Mode */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-2 font-bold">
            Typography Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "serif", label: "Editorial Serif" },
              { id: "sans", label: "Modern Sans" },
              { id: "marker", label: "Marker Hand" }
            ].map((font) => {
              const activeFont = slide.fontFamilyStyle || (
                slide.layout === "sticky_memo" ? "marker" :
                slide.layout === "bold_typography_hook" || slide.layout === "electric_quote" ? "sans" :
                "serif"
              );
              return (
                <button
                  key={font.id}
                  onClick={() => onUpdateSlide({ fontFamilyStyle: font.id as any })}
                  className={`py-1.5 rounded border text-xs font-mono uppercase tracking-wider transition-all ${
                    activeFont === font.id
                      ? "bg-stone-900 text-white border-stone-900 font-bold"
                      : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"
                  }`}
                >
                  {font.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Eyebrow Tag */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-1.5 font-bold">
            Eyebrow Tag (e.g. THE IDEA / THE SHOW)
          </label>
          <input
            type="text"
            value={slide.eyebrow}
            onChange={(e) => onUpdateSlide({ eyebrow: e.target.value.toUpperCase() })}
            placeholder="e.g. THE IDEA"
            className="w-full px-3 py-2 text-xs font-mono uppercase tracking-wider rounded border border-stone-300 bg-white text-stone-900 focus:border-[#A8541C] focus:outline-none"
          />
        </div>

        {/* Headline */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-1.5 font-bold">
            Headline Text
          </label>
          <textarea
            value={slide.headline}
            onChange={(e) => onUpdateSlide({ headline: e.target.value })}
            rows={2}
            placeholder="Main statement..."
            className="w-full px-3 py-2 text-sm font-ui font-bold rounded border border-stone-300 bg-white text-stone-900 focus:border-[#A8541C] focus:outline-none leading-snug"
          />
        </div>

        {/* Highlight Word / Phrase */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF2E93] block mb-1.5 font-bold">
            Highlight Word to Glow in Color
          </label>
          <input
            type="text"
            value={slide.highlight || ""}
            onChange={(e) => onUpdateSlide({ highlight: e.target.value })}
            placeholder="e.g. think it into existence"
            className="w-full px-3 py-2 text-xs rounded border border-[#FF2E93]/40 bg-white text-stone-900 focus:border-[#FF2E93] focus:outline-none font-medium"
          />
        </div>

        {/* Pill Action Button */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-1.5 font-bold">
            Pill Action Button (e.g. Now, the artists →)
          </label>
          <input
            type="text"
            value={slide.accentData?.pillCta?.text || ""}
            onChange={(e) => updatePillCta(e.target.value)}
            placeholder="e.g. Now, the artists → / What's the idea? →"
            className="w-full px-3 py-2 text-xs font-mono uppercase tracking-wider rounded border border-stone-300 bg-white text-stone-900 focus:border-[#A8541C] focus:outline-none"
          />
        </div>

        {/* Body Text */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-1.5 font-bold">
            Body Text / Narrative
          </label>
          <textarea
            value={slide.body}
            onChange={(e) => onUpdateSlide({ body: e.target.value })}
            rows={3}
            placeholder="Supporting paragraph or context..."
            className="w-full px-3 py-2 text-xs font-ui leading-relaxed rounded border border-stone-300 bg-white text-stone-900 focus:border-[#A8541C] focus:outline-none"
          />
        </div>

        {/* Quote Author */}
        <div>
          <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 block mb-1.5 font-bold">
            Quote Attribution (Author & Role)
          </label>
          <input
            type="text"
            value={slide.accentData?.quoteAuthor || ""}
            onChange={(e) => updateAccent("quoteAuthor", e.target.value)}
            placeholder="e.g. Bblewrap, curator"
            className="w-full px-3 py-1.5 text-xs rounded border border-stone-300 bg-white focus:outline-none font-ui"
          />
        </div>

        {/* Image Card */}
        <div className="border border-stone-200 rounded-lg p-3.5 bg-stone-50 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-700 font-bold">
              Attached Photograph
            </span>
            {primaryImage && (
              <button
                onClick={() => onUpdateSlide({ images: [] })}
                title="Remove image"
                className="text-xs text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>

          {primaryImage ? (
            <div className="space-y-2">
              <div className="h-28 rounded overflow-hidden relative border border-stone-200 bg-stone-100">
                <img
                  src={primaryImage.url}
                  alt={primaryImage.caption || "Slide image"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={onOpenAssetLibrary}
                  className="flex-1 py-1.5 px-3 rounded bg-white border border-stone-300 text-xs font-mono uppercase tracking-wider text-stone-800 hover:border-stone-500 transition-colors flex items-center justify-center gap-1.5"
                >
                  <ImageIcon size={12} />
                  <span>Replace</span>
                </button>
                <button
                  onClick={onOpenAssetLibrary}
                  className="py-1.5 px-3 rounded bg-white border border-stone-300 text-xs font-mono uppercase tracking-wider text-stone-600 hover:text-stone-900"
                  title="Focal Point & Zoom"
                >
                  <Sliders size={12} />
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={onOpenAssetLibrary}
              className="w-full py-4 border-2 border-dashed border-stone-300 rounded hover:border-[#A8541C] hover:bg-white transition-colors flex flex-col items-center gap-1 text-stone-500 hover:text-[#A8541C]"
            >
              <ImageIcon size={18} />
              <span className="text-xs font-mono uppercase tracking-wider font-semibold">
                Attach Image
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
