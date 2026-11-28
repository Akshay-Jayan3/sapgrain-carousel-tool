import React from "react";
import { LAYOUT_REGISTRY, LayoutDefinition } from "../../data/layoutRegistry";
import { SlideLayoutType } from "../../types/carousel";
import { X, Sparkles, BookOpen, Layers, Moon, ArrowRight } from "lucide-react";

interface LayoutPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLayout: (layoutId: SlideLayoutType) => void;
  currentLayout?: SlideLayoutType;
  mode?: "change" | "add";
}

export const LayoutPickerModal: React.FC<LayoutPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectLayout,
  currentLayout,
  mode = "change"
}) => {
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | "opening" | "content" | "turning_point" | "closing">("all");

  if (!isOpen) return null;

  const categories = [
    { id: "all", label: "All Compositions", icon: Layers },
    { id: "opening", label: "Opening & Covers", icon: Sparkles },
    { id: "content", label: "Editorial Content", icon: BookOpen },
    { id: "turning_point", label: "Turning Point (Dark)", icon: Moon },
    { id: "closing", label: "Closing & CTAs", icon: ArrowRight }
  ];

  const filteredLayouts = LAYOUT_REGISTRY.filter((layout) => {
    if (selectedCategory === "all") return true;
    return layout.category === selectedCategory;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#FBF8F1] w-full max-w-5xl rounded-lg shadow-2xl border border-[rgba(26,22,18,0.14)] overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[rgba(26,22,18,0.08)] flex justify-between items-center bg-[#F5F0E6]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#A8541C] font-semibold">
              Sapgrain Slide Library
            </span>
            <h2 className="font-display text-2xl font-medium text-[#1A1612]">
              {mode === "add" ? "Insert New Reusable Slide Layout" : "Switch Slide Layout"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-black/5 text-[#6B6055] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="px-6 py-3 border-b border-[rgba(26,22,18,0.08)] flex gap-2 overflow-x-auto bg-[#FBF8F1]">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-[#1A1612] text-[#FBF8F1]"
                    : "text-[#6B6055] hover:bg-[#F5F0E6] hover:text-[#1A1612]"
                }`}
              >
                <Icon size={14} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Layout Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLayouts.map((layout) => {
            const isCurrent = layout.id === currentLayout;
            const isDark = layout.defaultTheme === "dark";

            return (
              <div
                key={layout.id}
                onClick={() => {
                  onSelectLayout(layout.id);
                  onClose();
                }}
                className={`group p-5 rounded-lg border cursor-pointer transition-all hover:shadow-md flex flex-col justify-between ${
                  isCurrent
                    ? "border-[#A8541C] ring-2 ring-[#A8541C]/30 bg-[#F5F0E6]"
                    : "border-[rgba(26,22,18,0.12)] hover:border-[#1A1612] bg-white"
                }`}
              >
                <div>
                  {/* Miniature Wireframe Preview */}
                  <div
                    className={`h-32 rounded mb-4 p-3 flex flex-col justify-between border ${
                      isDark
                        ? "bg-[#1A1612] text-[#FBF8F1] border-white/10"
                        : layout.defaultTheme === "sand-2"
                        ? "bg-[#F5F0E6] text-[#1A1612] border-black/10"
                        : layout.defaultTheme === "sand-3"
                        ? "bg-[#EDE5D3] text-[#1A1612] border-black/10"
                        : "bg-[#FBF8F1] text-[#1A1612] border-black/10"
                    }`}
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono opacity-60 uppercase">
                      <span>SAPGRAIN</span>
                      <span>01 / 07</span>
                    </div>

                    <div className="space-y-1">
                      <div className="h-2 w-3/4 bg-current opacity-70 rounded-xs" />
                      <div className="h-1.5 w-1/2 bg-[#A8541C] rounded-xs" />
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-mono opacity-50">
                      <span>FIELD NOTE</span>
                      <span>SWIPE →</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-display text-lg font-medium text-[#1A1612]">
                      {layout.name}
                    </h3>
                    {isCurrent && (
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#A8541C] font-semibold bg-[#A8541C]/10 px-2 py-0.5 rounded">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6B6055] leading-relaxed">
                    {layout.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[rgba(26,22,18,0.06)] flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9A8E80]">
                    {layout.category.replace("_", " ")}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#A8541C] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Select Layout →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
