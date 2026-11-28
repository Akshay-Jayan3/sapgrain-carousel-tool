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

          {/* Reference Typographic Rules */}
          <div>
            <h3 className="font-display text-lg font-bold text-stone-900 mb-3">
              3. Visual Hook & Engagement Rules
            </h3>
            <div className="p-4 rounded border bg-stone-50 space-y-2 text-xs font-mono text-stone-700 leading-relaxed">
              <p>• <strong>Keyword Glow</strong>: Highlight single core phrases with Electric Magenta (`#FF2E93`) or Cobalt (`#293BAE`) so people scrolling Instagram stop immediately.</p>
              <p>• <strong>Pill Buttons</strong>: End slides with clean rounded action pills: `Now, the artists →` or `What's the idea? →` or `asign.art`.</p>
              <p>• <strong>Bottom Pagination Dots</strong>: Every slide features sleek indicator dots (`•••••••`) highlighting current slide progress.</p>
              <p>• <strong>Tactile Grid & Memos</strong>: Use the Blueprint theme with Post-it Sticky notes when discussing ideas, design experiments, and studio thinking.</p>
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
