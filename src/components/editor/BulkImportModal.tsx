import React, { useState, useRef } from "react";
import {
  FileSpreadsheet,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  Sparkles,
  ArrowRight,
  Layers,
  FileText
} from "lucide-react";
import { CarouselProject } from "../../types/carousel";
import { STARTER_PROJECTS } from "../../data/starterTemplates";
import {
  BulkRowData,
  downloadExcelTemplate,
  parseSpreadsheetFile,
  populateProjectFromSpreadsheet
} from "../../services/bulkExcelService";

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: CarouselProject;
  onApplyPopulatedProject: (project: CarouselProject) => void;
}

export const BulkImportModal: React.FC<BulkImportModalProps> = ({
  isOpen,
  onClose,
  currentProject,
  onApplyPopulatedProject
}) => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>("current");
  const [parsedRows, setParsedRows] = useState<BulkRowData[] | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [projectTitle, setProjectTitle] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  // Resolve active base template
  const baseTemplate: CarouselProject =
    selectedTemplateId === "current"
      ? currentProject
      : STARTER_PROJECTS.find((p) => p.id === selectedTemplateId) || currentProject;

  const handleFile = async (file: File) => {
    setError(null);
    setIsLoading(true);

    try {
      if (
        !file.name.endsWith(".xlsx") &&
        !file.name.endsWith(".xls") &&
        !file.name.endsWith(".csv")
      ) {
        throw new Error("Please upload a valid Excel (.xlsx, .xls) or CSV file.");
      }

      const rows = await parseSpreadsheetFile(file);
      if (rows.length === 0) {
        throw new Error("No data rows found in the uploaded file.");
      }

      setParsedRows(rows);
      setFileName(file.name);
      setProjectTitle(file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "));
    } catch (err: any) {
      console.error("Spreadsheet parsing failed:", err);
      setError(err.message || "Failed to parse spreadsheet file.");
      setParsedRows(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleApply = () => {
    if (!parsedRows || parsedRows.length === 0) return;

    const populatedProject = populateProjectFromSpreadsheet(
      baseTemplate,
      parsedRows,
      projectTitle || `${baseTemplate.title} (Auto-Populated)`
    );

    onApplyPopulatedProject(populatedProject);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-stone-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-700 text-white shadow-xs">
              <FileSpreadsheet size={18} />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-stone-900 leading-tight">
                Bulk Template Auto-Populate
              </h2>
              <p className="text-xs text-stone-500 font-mono">
                Upload Excel / CSV spreadsheet to instantly populate carousel slides
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-stone-200 text-stone-500 hover:text-stone-900 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 scrollbar-thin">
          {/* Step 1 & 2: Template Selection & Download */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Step 1: Base Template */}
            <div className="p-4 rounded-lg border border-stone-200 bg-stone-50/50 space-y-2">
              <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 font-bold block flex items-center gap-1.5">
                <Layers size={13} className="text-[#A8541C]" />
                <span>1. Select Base Template Design</span>
              </label>
              <select
                value={selectedTemplateId}
                onChange={(e) => setSelectedTemplateId(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono uppercase tracking-wider rounded border border-stone-300 bg-white text-stone-900 focus:border-[#A8541C] focus:outline-none"
              >
                <option value="current">Current Carousel Blueprint ({currentProject.slides.length} slides)</option>
                {STARTER_PROJECTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.category.toUpperCase().replace("_", " ")} — {p.title}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-stone-500">
                Governs the visual pacing, font pairings, and layout sequence.
              </p>
            </div>

            {/* Step 2: Download Template */}
            <div className="p-4 rounded-lg border border-stone-200 bg-stone-50/50 space-y-2">
              <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 font-bold block flex items-center gap-1.5">
                <Download size={13} className="text-emerald-700" />
                <span>2. Download Pre-Formatted File</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => downloadExcelTemplate(baseTemplate, "xlsx")}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors shadow-2xs"
                >
                  <FileSpreadsheet size={13} />
                  <span>Excel (.xlsx)</span>
                </button>
                <button
                  onClick={() => downloadExcelTemplate(baseTemplate, "csv")}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-stone-700 hover:bg-stone-800 text-white text-xs font-mono uppercase tracking-wider font-semibold transition-colors shadow-2xs"
                >
                  <FileText size={13} />
                  <span>CSV (.csv)</span>
                </button>
              </div>
              <p className="text-[11px] text-stone-500">
                Columns: Headline, Highlight, Body, Eyebrow, ImageUrl, PillCta, QuoteAuthor, Theme
              </p>
            </div>
          </div>

          {/* Step 3: Drag & Drop Upload Area */}
          <div>
            <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 font-bold block mb-2">
              3. Upload Completed Spreadsheet
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-emerald-600 bg-emerald-50/60"
                  : parsedRows
                  ? "border-emerald-500/50 bg-emerald-50/20 hover:border-emerald-600"
                  : "border-stone-300 hover:border-stone-400 bg-stone-50/30"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx, .xls, .csv"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleFile(e.target.files[0]);
                  }
                }}
                className="hidden"
              />

              <div className="flex flex-col items-center justify-center space-y-2">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    parsedRows ? "bg-emerald-100 text-emerald-700" : "bg-stone-100 text-stone-500"
                  }`}
                >
                  {parsedRows ? <CheckCircle2 size={24} /> : <Upload size={22} />}
                </div>

                {parsedRows ? (
                  <div>
                    <span className="font-display font-bold text-base text-stone-900 block">
                      {fileName} ({parsedRows.length} slides ready)
                    </span>
                    <span className="text-xs font-mono text-emerald-700 mt-1 block">
                      Click or drop another file to replace
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="font-display font-medium text-sm text-stone-900 block">
                      Drag & drop your Excel (.xlsx, .xls) or CSV file here
                    </span>
                    <span className="text-xs font-mono text-stone-500 mt-1 block">
                      or click to browse from your computer
                    </span>
                  </div>
                )}
              </div>
            </div>

            {error && (
              <div className="mt-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle size={15} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Step 4: Preview Table */}
          {parsedRows && parsedRows.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-700 font-bold">
                  Parsed Slide Preview ({parsedRows.length} slides)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-stone-500">Project Title:</span>
                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="Enter project title..."
                    className="px-2.5 py-1 text-xs font-ui font-medium rounded border border-stone-300 bg-white text-stone-900 focus:outline-none focus:border-stone-500 w-64"
                  />
                </div>
              </div>

              <div className="border border-stone-200 rounded-lg overflow-hidden shadow-2xs max-h-60 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-100 text-stone-700 font-mono text-[10px] uppercase tracking-wider sticky top-0 border-b border-stone-200">
                    <tr>
                      <th className="py-2.5 px-3 w-12 text-center">#</th>
                      <th className="py-2.5 px-3 w-28">Layout</th>
                      <th className="py-2.5 px-3 w-28">Eyebrow</th>
                      <th className="py-2.5 px-3">Headline Hook</th>
                      <th className="py-2.5 px-3">Body Content</th>
                      <th className="py-2.5 px-3 w-28">CTA Button</th>
                      <th className="py-2.5 px-3 w-20 text-center">Image</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white font-ui">
                    {parsedRows.map((row, idx) => (
                      <tr key={idx} className="hover:bg-stone-50/80 transition-colors">
                        <td className="py-2 px-3 text-center font-mono font-bold text-stone-500">
                          {String(idx + 1).padStart(2, "0")}
                        </td>
                        <td className="py-2 px-3 font-mono text-[10px] text-stone-600 truncate max-w-[110px]">
                          {row.layout || baseTemplate.slides[idx % baseTemplate.slides.length]?.layout || "auto"}
                        </td>
                        <td className="py-2 px-3 font-mono text-[10px] text-stone-500 truncate max-w-[110px]">
                          {row.eyebrow || baseTemplate.slides[idx % baseTemplate.slides.length]?.eyebrow || "—"}
                        </td>
                        <td className="py-2 px-3 font-semibold text-stone-900 truncate max-w-[180px]">
                          {row.headline}
                        </td>
                        <td className="py-2 px-3 text-stone-600 truncate max-w-[200px]">
                          {row.body || "—"}
                        </td>
                        <td className="py-2 px-3 font-mono text-[10px] text-stone-600 truncate max-w-[110px]">
                          {row.pillCta || "—"}
                        </td>
                        <td className="py-2 px-3 text-center">
                          {row.imageUrl ? (
                            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" title="Image provided" />
                          ) : (
                            <span className="text-[10px] text-stone-400">template</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="text-xs text-stone-500 font-mono">
            {parsedRows ? (
              <span>Ready to generate {parsedRows.length} slides with Sapgrain design rules.</span>
            ) : (
              <span>Download template or upload your spreadsheet to begin.</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded border border-stone-300 text-xs font-mono uppercase tracking-wider text-stone-700 hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!parsedRows || parsedRows.length === 0}
              className="flex items-center gap-1.5 px-5 py-2 rounded bg-[#1A1612] text-white hover:bg-[#A8541C] text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-xs disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Sparkles size={13} className="text-[#F2DFBF]" />
              <span>Auto-Populate Carousel</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
