import React, { useState } from "react";
import {
  generateCarouselFromEditorialAI,
  PRESET_TOPICS,
  EditorialPromptInput,
  convertStandardJSONToProject
} from "../../services/editorialAgent";
import { CarouselProject, StandardCarouselExportJSON } from "../../types/carousel";
import { Sparkles, X, Copy, Check, FileText, Code, ArrowRight } from "lucide-react";

interface AIGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyProject: (project: CarouselProject) => void;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
  isOpen,
  onClose,
  onApplyProject
}) => {
  const [topic, setTopic] = useState<string>("Rajeev Pulavar — The Living Shadow of Koonathara");
  const [pillar, setPillar] = useState<"The Artist" | "The Practice" | "The Question" | "Behind Sapgrain" | "Studio Object" | "Field Archive">("The Artist");
  const [slideCount, setSlideCount] = useState<5 | 6 | 7>(6);
  const [rawNotes, setRawNotes] = useState<string>(PRESET_TOPICS[0].rawNotes);
  const [activeTab, setActiveTab] = useState<"builder" | "json" | "caption">("builder");
  const [generatedJSON, setGeneratedJSON] = useState<StandardCarouselExportJSON | null>(null);
  const [jsonText, setJsonText] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [jsonError, setJsonError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: typeof PRESET_TOPICS[0]) => {
    setTopic(preset.topic);
    setPillar(preset.pillar);
    setRawNotes(preset.rawNotes);
  };

  const handleGenerate = () => {
    const result = generateCarouselFromEditorialAI({
      topic,
      pillar,
      slideCount,
      rawNotes
    });
    setGeneratedJSON(result);
    setJsonText(JSON.stringify(result, null, 2));
    setJsonError(null);
    setActiveTab("json");
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadIntoStudio = () => {
    try {
      let parsed: StandardCarouselExportJSON;
      if (activeTab === "json" && jsonText) {
        parsed = JSON.parse(jsonText);
      } else if (generatedJSON) {
        parsed = generatedJSON;
      } else {
        parsed = generateCarouselFromEditorialAI({ topic, pillar, slideCount, rawNotes });
      }

      const project = convertStandardJSONToProject(parsed);
      onApplyProject(project);
      onClose();
    } catch (err: any) {
      setJsonError("Invalid JSON structure: " + err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#FBF8F1] w-full max-w-4xl rounded-lg shadow-2xl border border-[rgba(26,22,18,0.14)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[rgba(26,22,18,0.08)] flex justify-between items-center bg-[#1A1612] text-[#FBF8F1]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#A8541C] flex items-center justify-center text-white">
              <Sparkles size={16} />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#A8541C] font-semibold block">
                Sapgrain Editorial & Carousel AI Agent
              </span>
              <h2 className="font-display text-2xl font-normal text-white">
                Transform Field Notes into Museum-Grade Carousels
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-white/10 text-stone-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* View Tabs */}
        <div className="px-6 py-2.5 border-b border-[rgba(26,22,18,0.08)] flex gap-4 bg-[#F5F0E6] text-xs font-mono uppercase tracking-wider">
          <button
            onClick={() => setActiveTab("builder")}
            className={`py-1.5 px-3 rounded flex items-center gap-2 transition-colors ${
              activeTab === "builder"
                ? "bg-[#1A1612] text-white font-semibold"
                : "text-[#6B6055] hover:text-[#1A1612]"
            }`}
          >
            <FileText size={14} />
            1. Editorial Topic & Notes
          </button>
          <button
            onClick={() => {
              if (!generatedJSON) handleGenerate();
              setActiveTab("json");
            }}
            className={`py-1.5 px-3 rounded flex items-center gap-2 transition-colors ${
              activeTab === "json"
                ? "bg-[#1A1612] text-white font-semibold"
                : "text-[#6B6055] hover:text-[#1A1612]"
            }`}
          >
            <Code size={14} />
            2. Structured JSON Output
          </button>
          {generatedJSON && (
            <button
              onClick={() => setActiveTab("caption")}
              className={`py-1.5 px-3 rounded flex items-center gap-2 transition-colors ${
                activeTab === "caption"
                  ? "bg-[#1A1612] text-white font-semibold"
                  : "text-[#6B6055] hover:text-[#1A1612]"
              }`}
            >
              3. Long-Form Caption & Tags
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* TAB 1: BUILDER */}
          {activeTab === "builder" && (
            <div className="space-y-6">
              {/* Preset Selector */}
              <div>
                <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] block mb-2 font-semibold">
                  Select a Curated Field Study Preset:
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {PRESET_TOPICS.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectPreset(preset)}
                      className={`p-2.5 rounded border text-left text-xs transition-all ${
                        topic === preset.topic
                          ? "border-[#A8541C] bg-[#F5F0E6] ring-1 ring-[#A8541C]"
                          : "border-black/10 bg-white hover:border-black/30"
                      }`}
                    >
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#A8541C] block">
                        {preset.pillar}
                      </span>
                      <span className="font-display font-medium text-[#1A1612] line-clamp-2 mt-0.5">
                        {preset.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Topic & Pillar */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] block mb-1 font-semibold">
                    Carousel Editorial Topic / Headline Hook
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Rajeev Pulavar — Sacred Deerskin Shadow Puppetry"
                    className="w-full px-3 py-2 text-sm font-display rounded border border-black/15 bg-white text-[#1A1612] focus:border-[#A8541C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] block mb-1 font-semibold">
                    Editorial Pillar
                  </label>
                  <select
                    value={pillar}
                    onChange={(e) => setPillar(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs font-mono uppercase tracking-wider rounded border border-black/15 bg-white text-[#1A1612] focus:border-[#A8541C] focus:outline-none"
                  >
                    <option value="The Artist">The Artist</option>
                    <option value="The Practice">The Practice</option>
                    <option value="The Question">The Question</option>
                    <option value="Behind Sapgrain">Behind Sapgrain</option>
                    <option value="Studio Object">Studio Object</option>
                    <option value="Field Archive">Field Archive</option>
                  </select>
                </div>
              </div>

              {/* Slide Count Architecture */}
              <div>
                <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] block mb-2 font-semibold">
                  Slide Deck Architecture:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[5, 6, 7].map((num) => (
                    <button
                      key={num}
                      onClick={() => setSlideCount(num as any)}
                      className={`p-3 rounded border text-left transition-all ${
                        slideCount === num
                          ? "border-[#A8541C] bg-[#F5F0E6] ring-1 ring-[#A8541C]"
                          : "border-black/10 bg-white hover:border-black/25"
                      }`}
                    >
                      <span className="font-display text-lg font-semibold text-[#A8541C] block">
                        {num} Slides
                      </span>
                      <span className="text-[10px] text-[#6B6055] font-mono block mt-0.5">
                        {num === 5 && "Hook → Context → Detail → Meaning → Invitation"}
                        {num === 6 && "Hook → Context → Proof → Voice → Meaning → Invitation"}
                        {num === 7 && "Hook → Context → Proof → Voice → Meaning → Process → Invitation"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Raw Notes Input */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] font-semibold">
                    Raw Topic, Interview Notes, or Field Article
                  </label>
                  <span className="text-[10px] font-mono text-[#9A8E80]">Paste unformatted text</span>
                </div>
                <textarea
                  value={rawNotes}
                  onChange={(e) => setRawNotes(e.target.value)}
                  rows={6}
                  placeholder="Paste field recordings, artisan quotes, material descriptions, and historical context..."
                  className="w-full px-3 py-2 text-xs font-mono leading-relaxed rounded border border-black/15 bg-white text-[#1A1612] focus:border-[#A8541C] focus:outline-none"
                />
              </div>

              {/* Generate Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleGenerate}
                  className="w-full py-3.5 bg-[#A8541C] text-white font-mono text-xs uppercase tracking-[0.25em] font-semibold rounded-md hover:bg-[#8D421A] transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <Sparkles size={16} />
                  <span>Generate Museum-Grade 5–7 Slide Deck</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: STRUCTURED JSON */}
          {activeTab === "json" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono uppercase tracking-wider text-[#6B6055]">
                  Standard Structured Carousel JSON (Editable):
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyJSON}
                    className="px-3 py-1 bg-white border border-black/15 rounded text-xs font-mono uppercase tracking-wider text-[#1A1612] hover:bg-[#F5F0E6] flex items-center gap-1.5"
                  >
                    {copied ? <Check size={13} className="text-emerald-700" /> : <Copy size={13} />}
                    <span>{copied ? "Copied" : "Copy JSON"}</span>
                  </button>
                </div>
              </div>

              {jsonError && (
                <div className="p-3 bg-red-100 border border-red-300 text-red-800 text-xs rounded font-mono">
                  {jsonError}
                </div>
              )}

              <textarea
                value={jsonText}
                onChange={(e) => {
                  setJsonText(e.target.value);
                  setJsonError(null);
                }}
                rows={18}
                className="w-full p-4 font-mono text-xs bg-[#1A1612] text-[#FBF8F1] rounded border border-black/20 focus:outline-none selection:bg-[#A8541C]"
              />
            </div>
          )}

          {/* TAB 3: CAPTION & HASHTAGS */}
          {activeTab === "caption" && generatedJSON && (
            <div className="space-y-6">
              <div className="p-6 bg-white rounded border border-black/10 space-y-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A8541C] font-semibold block">
                  Feed Caption Headline
                </span>
                <h3 className="font-display text-2xl font-medium text-[#1A1612]">
                  {generatedJSON.carousel.caption.headline}
                </h3>

                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#6B6055] font-semibold block pt-2">
                  Editorial Body Narrative
                </span>
                <p className="font-body text-lg leading-relaxed text-[#3D352D] whitespace-pre-line">
                  {generatedJSON.carousel.caption.body}
                </p>

                <div className="pt-4 border-t flex flex-wrap gap-2">
                  {generatedJSON.carousel.caption.hashtags.map((tag, i) => (
                    <span key={i} className="text-xs font-mono text-[#A8541C] bg-[#F5F0E6] px-2.5 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[rgba(26,22,18,0.08)] flex justify-between items-center bg-[#F5F0E6]">
          <span className="text-xs text-[#6B6055] font-mono">
            Output format conforms strictly to Sapgrain Design Tokens.
          </span>
          <button
            onClick={handleLoadIntoStudio}
            className="px-6 py-2.5 bg-[#1A1612] text-[#FBF8F1] hover:bg-[#A8541C] font-mono text-xs uppercase tracking-widest font-semibold rounded transition-colors flex items-center gap-2 shadow"
          >
            <span>Load into Studio Canvas</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
