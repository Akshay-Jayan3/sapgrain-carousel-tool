import React from "react";
import { X } from "lucide-react";

interface BrandSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrandSettingsModal: React.FC<BrandSettingsModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-4xl rounded-lg shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-200 flex justify-between items-center bg-stone-50">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#293BAE] font-bold">
              Sapgrain Color & Design Tokens
            </span>
            <h2 className="font-display text-2xl font-bold text-stone-900">
              Contemporary Art & Editorial Palette Architecture
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-stone-200 text-stone-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Primary & Highlights */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              1. Brand Accents & Vibrant Glow Highlights
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-lg bg-[#293BAE] text-white shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Electric Cobalt</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#293BAE · Primary Brand</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Main CTAs & Hooks</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#E96842] text-white shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Warm Vermilion</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#E96842 · Craft Discovery</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Pull quotes & Attention</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#FF2E93] text-white shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Gallery Magenta</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#FF2E93 · Modern Pop</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Show Hooks & Pills</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#C5D65B] text-stone-900 shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Pigment Lime</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#C5D65B · Techniques</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Experiments & Fresh</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
              <div className="p-3.5 rounded-lg bg-[#B9A1D5] text-stone-900 shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Soft Violet</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#B9A1D5 · Contemplation</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Deep Thought Slides</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#F3EFAE] text-stone-900 shadow-xs border border-yellow-200">
                <span className="text-xs font-mono uppercase font-bold block">Canvas Yellow</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#F3EFAE · Sticky Note</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Memos & Ideation</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#526B68] text-white shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Mineral Slate</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#526B68 · Archival Notes</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Geographic & Dates</span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#7A1D14] text-white shadow-xs">
                <span className="text-xs font-mono uppercase font-bold block">Terracotta Seal</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#7A1D14 · Wax Seal</p>
                <span className="text-[9px] uppercase tracking-wider block mt-2 opacity-70">Authentic Signature</span>
              </div>
            </div>
          </div>

          {/* Canvas Themes */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              2. Canvas Surfaces & Backgrounds
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded border border-stone-200 bg-[#FBF8F1]">
                <span className="text-xs font-mono uppercase font-bold text-stone-900">Cream Canvas (Sand-1)</span>
                <p className="text-[11px] font-mono text-stone-500 mt-1">#FBF8F1 · Clean & Warm</p>
              </div>
              <div className="p-3.5 rounded border border-blue-400 bg-blueprint-grid text-white">
                <span className="text-xs font-mono uppercase font-bold">Blueprint Grid</span>
                <p className="text-[11px] font-mono opacity-80 mt-1">#0A58F6 · Electric Ideation</p>
              </div>
              <div className="p-3.5 rounded border border-stone-800 bg-[#1B110B] text-white">
                <span className="text-xs font-mono uppercase font-bold">Renaissance Espresso</span>
                <p className="text-[11px] font-mono opacity-70 mt-1">#1B110B · Deep Art Gallery</p>
              </div>
            </div>
          </div>

          {/* 3. Typography Scale & Hierarchy */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              3. Modular Typography Scale (1080×1350 px Base)
            </h3>
            <div className="border border-stone-200 rounded-lg overflow-hidden bg-white text-xs">
              <table className="w-full text-left border-collapse">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-mono text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Role</th>
                    <th className="p-3">Font Family</th>
                    <th className="p-3">Size & Weight</th>
                    <th className="p-3">Sample Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-800">
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#293BAE]">Display Hook</td>
                    <td className="p-3 font-mono text-stone-500">EB Garamond / Inter</td>
                    <td className="p-3 font-mono">72–88px · 700</td>
                    <td className="p-3 font-display font-bold text-base truncate max-w-[200px]">Space is Only Thought</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#E96842]">Pull-Quote</td>
                    <td className="p-3 font-mono text-stone-500">EB Garamond (Italic)</td>
                    <td className="p-3 font-mono">56–68px · 400 Italic</td>
                    <td className="p-3 font-serif italic text-base truncate max-w-[200px]">“The shadow is truer than the body”</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-[#2D6B5E]">Pill CTA</td>
                    <td className="p-3 font-mono text-stone-500">Inter (font-ui)</td>
                    <td className="p-3 font-mono">20–22px · 700 Bold</td>
                    <td className="p-3">
                      <span className="px-3 py-1 rounded-full bg-[#FF2E93] text-white font-ui font-bold text-xs inline-flex items-center gap-1 shadow-2xs">
                        Swipe through the walls →
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-bold text-stone-600">Body Prose</td>
                    <td className="p-3 font-mono text-stone-500">EB Garamond / Inter</td>
                    <td className="p-3 font-mono">24–28px · 1.65 line-height</td>
                    <td className="p-3 font-body text-xs text-stone-600 truncate max-w-[200px]">Long before synthetic paint tubes...</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. The 6 Signature Brand Moats */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              4. The 6 Unique Sapgrain Signature Touches
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-[#293BAE] block">1. Regional Craft Glyph</span>
                <p className="text-xs text-stone-600 leading-snug">Native script badges (Malayalam, Tamil) alongside English eyebrows to honor geographic artisan lineage.</p>
              </div>
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-[#FF2E93] block">2. Keyword Glow Highlighter</span>
                <p className="text-xs text-stone-600 leading-snug">Illuminate 1–3 high-tension words in vibrant swatches so fast-scrolling audiences stop immediately.</p>
              </div>
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-[#7A1D14] block">3. Terracotta Wax Seal</span>
                <p className="text-xs text-stone-600 leading-snug">Monogrammed wax stamp communicating authentic master craft verification and editorial authority.</p>
              </div>
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-[#E96842] block">4. Mixed-Case Tactile Pills</span>
                <p className="text-xs text-stone-600 leading-snug">Fitts's Law-compliant, high-contrast action buttons in natural sentence case with directional arrows.</p>
              </div>
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-[#0A58F6] block">5. Blueprint Grid & Memos</span>
                <p className="text-xs text-stone-600 leading-snug">Tactile drafting lines and floating Post-it notes for design thinking, workshops, and raw ideas.</p>
              </div>
              <div className="p-3.5 rounded-lg border border-stone-200 bg-stone-50 space-y-1">
                <span className="text-xs font-mono uppercase font-bold text-stone-800 block">6. Museum Matting & Scrims</span>
                <p className="text-xs text-stone-600 leading-snug">Dual top & bottom protective gradients preserving 100% legibility of mastheads, numbers, and captions.</p>
              </div>
            </div>
          </div>

          {/* Reference Typographic Rules */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              5. Cognitive Psychology & Visual Laws
            </h3>
            <div className="p-4 rounded border bg-stone-50 space-y-2 text-xs font-mono text-stone-700 leading-relaxed">
              <p>• <strong>Bouma Effect (Word Recognition)</strong>: Never use all-caps monospace for action prose. Sentence case preserves word silhouettes, boosting reading speed by 300%.</p>
              <p>• <strong>WCAG 2.1 AA/AAA Contrast</strong>: Automated luminance checking dynamically assigns pure white or deep ink to ensure minimum 4.5:1 ratio across all swatches.</p>
              <p>• <strong>Hick's Law</strong>: Single dominant focal point per slide. Keep narrative copy between 18 and 38 words for maximum retention.</p>
              <p>• <strong>Full Specification</strong>: Detailed guidelines are documented in <code className="bg-stone-200 px-1 py-0.5 rounded text-stone-900">DESIGN_SYSTEM.md</code>.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-stone-200 flex justify-end bg-stone-50">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-900 text-white rounded font-mono text-xs uppercase tracking-wider hover:bg-[#293BAE] transition-colors"
          >
            Close Reference
          </button>
        </div>
      </div>
    </div>
  );
};
