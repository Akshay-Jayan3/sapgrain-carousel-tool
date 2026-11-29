import React, { useState } from "react";
import { CarouselProject, CarouselStatus } from "../../types/carousel";
import { STARTER_PROJECTS } from "../../data/starterTemplates";
import {
  Sparkles,
  Download,
  FileDown,
  Layers,
  Settings,
  Eye,
  ChevronDown,
  Plus,
  FolderOpen,
  FileSpreadsheet
} from "lucide-react";

interface HeaderNavProps {
  project: CarouselProject;
  onUpdateProject: (updated: Partial<CarouselProject>) => void;
  onSelectStarterProject: (preset: CarouselProject) => void;
  onNewBlankProject: () => void;
  onOpenAIAgent: () => void;
  onOpenBulkImport: () => void;
  onOpenBrandSettings: () => void;
  showSafeAreas: boolean;
  onToggleSafeAreas: () => void;
  showGrain: boolean;
  onToggleGrain: () => void;
  onExportSingleSlide: () => void;
  onExportZIP: () => void;
  onExportPDF: () => void;
  onExportJSON: () => void;
  isExporting: boolean;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  project,
  onUpdateProject,
  onSelectStarterProject,
  onNewBlankProject,
  onOpenAIAgent,
  onOpenBulkImport,
  onOpenBrandSettings,
  showSafeAreas,
  onToggleSafeAreas,
  showGrain,
  onToggleGrain,
  onExportSingleSlide,
  onExportZIP,
  onExportPDF,
  onExportJSON,
  isExporting
}) => {
  const [showPresetsMenu, setShowPresetsMenu] = useState<boolean>(false);
  const [showExportMenu, setShowExportMenu] = useState<boolean>(false);

  const statuses: { id: CarouselStatus; label: string }[] = [
    { id: "draft", label: "Draft" },
    { id: "in_progress", label: "In Progress" },
    { id: "ready_for_review", label: "In Review" },
    { id: "approved", label: "Approved" },
    { id: "published", label: "Published" }
  ];

  return (
    <header className="bg-white border-b border-stone-200 px-3 sm:px-5 py-2.5 select-none relative z-30 shadow-xs">
      <div className="flex items-center justify-between gap-2 sm:gap-4 flex-wrap md:flex-nowrap">
        {/* Left Section: Brand Logo & Project Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-sm bg-[#1A1612] text-[#A8541C] flex items-center justify-center font-serif text-lg font-bold shadow-xs">
              S
            </div>
            <div className="hidden sm:block">
              <span className="font-serif font-black tracking-widest text-xs sm:text-sm text-[#1A1612] block leading-none">
                SAPGRAIN
              </span>
              <span className="text-[8px] sm:text-[9px] font-mono tracking-[0.2em] text-[#A8541C] uppercase block font-semibold mt-0.5">
                STUDIO
              </span>
            </div>
          </div>

          <div className="h-5 w-[1px] bg-stone-200 hidden sm:block flex-shrink-0" />

          {/* Project Title Input */}
          <div className="flex items-center gap-2 min-w-0">
            <input
              type="text"
              value={project.title}
              onChange={(e) => onUpdateProject({ title: e.target.value })}
              placeholder="Project title..."
              className="font-display text-xs sm:text-sm font-medium bg-transparent border-b border-transparent hover:border-stone-300 focus:border-[#A8541C] focus:bg-stone-50 px-1 py-0.5 rounded text-stone-900 focus:outline-none w-32 sm:w-48 md:w-56 lg:w-64 transition-colors truncate"
              title={project.title}
            />

            {/* Status Select */}
            <select
              value={project.status}
              onChange={(e) => onUpdateProject({ status: e.target.value as CarouselStatus })}
              className="text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded border border-stone-200 bg-stone-50 text-stone-700 focus:outline-none cursor-pointer flex-shrink-0"
            >
              {statuses.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center Section: Templates & AI Agent */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Templates Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowPresetsMenu(!showPresetsMenu);
                setShowExportMenu(false);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-stone-200 text-xs font-mono uppercase tracking-wider text-stone-800 bg-stone-50 hover:bg-stone-100 transition-colors"
            >
              <FolderOpen size={13} className="text-[#A8541C]" />
              <span className="hidden md:inline">Templates</span>
              <ChevronDown size={12} className="opacity-70" />
            </button>

            {showPresetsMenu && (
              <div className="absolute top-full mt-1.5 left-0 w-72 sm:w-80 bg-white rounded-lg shadow-xl border border-stone-200 p-2 z-50 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 px-2 py-1 block">
                  Editorial Presets (Categories A–F)
                </span>
                <div className="space-y-1 max-h-72 overflow-y-auto">
                  {STARTER_PROJECTS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => {
                        onSelectStarterProject(preset);
                        setShowPresetsMenu(false);
                      }}
                      className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs transition-colors"
                    >
                      <span className="text-[9px] font-mono uppercase tracking-wider text-[#A8541C] block font-semibold">
                        {preset.category.replace("_", " ")}
                      </span>
                      <span className="font-display font-medium text-stone-900 block truncate">
                        {preset.title}
                      </span>
                    </button>
                  ))}
                  <div className="pt-1 border-t mt-1">
                    <button
                      onClick={() => {
                        onNewBlankProject();
                        setShowPresetsMenu(false);
                      }}
                      className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs font-mono uppercase tracking-wider text-stone-900 flex items-center gap-2"
                    >
                      <Plus size={13} />
                      <span>Create Blank Carousel</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bulk Excel Auto-Populate Button */}
          <button
            onClick={onOpenBulkImport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-xs"
            title="Auto-populate slides from Excel (.xlsx) or CSV"
          >
            <FileSpreadsheet size={13} />
            <span className="hidden sm:inline">Bulk Excel</span>
          </button>

          {/* AI Editorial Agent Button */}
          <button
            onClick={onOpenAIAgent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A1612] text-white hover:bg-[#A8541C] text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-xs"
            title="Open AI Editorial Agent"
          >
            <Sparkles size={13} className="text-[#F2DFBF]" />
            <span className="hidden sm:inline">AI Agent</span>
          </button>

          {/* Brand Tokens Button */}
          <button
            onClick={onOpenBrandSettings}
            title="Sapgrain Design Token Reference"
            className="p-1.5 rounded hover:bg-stone-100 text-stone-600 hover:text-stone-900 transition-colors"
          >
            <Settings size={15} />
          </button>
        </div>

        {/* Right Section: Guides & Export Menu (Zoom removed per request) */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Safe Areas Guide Toggle */}
          <button
            onClick={onToggleSafeAreas}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider border transition-colors ${
              showSafeAreas
                ? "bg-red-50 text-red-700 border-red-300 font-semibold"
                : "bg-white text-stone-600 border-stone-200 hover:text-stone-900"
            }`}
            title="Toggle Instagram Safe Areas (Profile Header & Action Bar)"
          >
            <Eye size={13} />
            <span className="hidden lg:inline">Guides</span>
          </button>

          {/* Paper Grain Overlay Toggle */}
          <button
            onClick={onToggleGrain}
            className={`px-2.5 py-1.5 rounded text-xs font-mono uppercase tracking-wider border transition-colors ${
              showGrain
                ? "bg-stone-800 text-white border-stone-800 font-bold"
                : "bg-white text-stone-600 border-stone-200 hover:text-stone-900"
            }`}
            title="Toggle Tactile Archival Paper Grain Texture"
          >
            <span className="text-[11px]">Grain</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowExportMenu(!showExportMenu);
                setShowPresetsMenu(false);
              }}
              disabled={isExporting}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#A8541C] text-white hover:bg-[#8D421A] text-xs font-mono uppercase tracking-wider font-semibold shadow-xs transition-all disabled:opacity-50"
            >
              <Download size={13} />
              <span>{isExporting ? "..." : "Export"}</span>
              <ChevronDown size={11} />
            </button>

            {showExportMenu && (
              <div className="absolute top-full mt-1.5 right-0 w-60 sm:w-64 bg-white rounded-lg shadow-xl border border-stone-200 p-2 z-50 text-left">
                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 px-2 py-1 block">
                  Publication Exports
                </span>

                <button
                  onClick={() => {
                    onExportSingleSlide();
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Download size={14} className="text-[#A8541C]" />
                  <div>
                    <span className="font-semibold text-stone-900 block">Single Slide (PNG)</span>
                    <span className="text-[10px] text-stone-500">1080 × 1350 px · Active slide</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onExportZIP();
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Layers size={14} className="text-[#A8541C]" />
                  <div>
                    <span className="font-semibold text-stone-900 block">All Slides (ZIP)</span>
                    <span className="text-[10px] text-stone-500">Sequential numbered PNGs</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    onExportPDF();
                    setShowExportMenu(false);
                  }}
                  className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <FileDown size={14} className="text-[#A8541C]" />
                  <div>
                    <span className="font-semibold text-stone-900 block">LinkedIn PDF</span>
                    <span className="text-[10px] text-stone-500">Multi-page portrait carousel</span>
                  </div>
                </button>

                <div className="pt-1 border-t border-stone-100 mt-1">
                  <button
                    onClick={() => {
                      onExportJSON();
                      setShowExportMenu(false);
                    }}
                    className="w-full text-left p-2 rounded hover:bg-stone-50 text-xs font-mono flex items-center gap-2 transition-colors"
                  >
                    <FileDown size={14} className="text-stone-500" />
                    <div>
                      <span className="font-semibold text-stone-900 block">Project JSON</span>
                      <span className="text-[10px] text-stone-500">Structured backup file</span>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
