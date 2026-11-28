import React, { useState } from "react";
import { CURATED_ASSETS, CuratedAsset } from "../../data/curatedAssets";
import { SlideImage } from "../../types/carousel";
import { X, Upload, Image as ImageIcon, Check } from "lucide-react";

interface AssetLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (image: SlideImage) => void;
  currentImage?: SlideImage | null;
}

export const AssetLibraryModal: React.FC<AssetLibraryModalProps> = ({
  isOpen,
  onClose,
  onSelectImage,
  currentImage
}) => {
  const [activeTab, setActiveTab] = useState<"curated" | "upload" | "adjust">("curated");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [focalX, setFocalX] = useState<number>(currentImage?.focalX ?? 50);
  const [focalY, setFocalY] = useState<number>(currentImage?.focalY ?? 50);
  const [zoom, setZoom] = useState<number>(currentImage?.zoom ?? 1);
  const [fit, setFit] = useState<"cover" | "contain">(currentImage?.fit ?? "cover");
  const [caption, setCaption] = useState<string>(currentImage?.caption ?? "");

  if (!isOpen) return null;

  const categories = ["all", "craft", "artisan", "material", "architecture", "process"];

  const filteredAssets = CURATED_ASSETS.filter((asset) => {
    if (selectedCategory === "all") return true;
    return asset.category === selectedCategory;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const dataUrl = uploadEvent.target?.result as string;
        onSelectImage({
          id: `upload-${Date.now()}`,
          url: dataUrl,
          caption: file.name.replace(/\.[^/.]+$/, ""),
          focalX: 50,
          focalY: 50,
          zoom: 1,
          fit: "cover"
        });
        onClose();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveAdjustments = () => {
    if (currentImage) {
      onSelectImage({
        ...currentImage,
        focalX,
        focalY,
        zoom,
        fit,
        caption
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#FBF8F1] w-full max-w-4xl rounded-lg shadow-2xl border border-[rgba(26,22,18,0.14)] overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[rgba(26,22,18,0.08)] flex justify-between items-center bg-[#F5F0E6]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#A8541C] font-semibold">
              Asset & Imagery Management
            </span>
            <h2 className="font-display text-2xl font-medium text-[#1A1612]">
              Select or Upload Archival Photography
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-black/5 text-[#6B6055] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2 border-b border-[rgba(26,22,18,0.08)] flex gap-4 bg-[#FBF8F1]">
          <button
            onClick={() => setActiveTab("curated")}
            className={`py-2 text-xs font-mono uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === "curated"
                ? "border-[#A8541C] text-[#A8541C] font-semibold"
                : "border-transparent text-[#6B6055] hover:text-[#1A1612]"
            }`}
          >
            <ImageIcon size={14} />
            Sapgrain Field Archive
          </button>
          <button
            onClick={() => setActiveTab("upload")}
            className={`py-2 text-xs font-mono uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === "upload"
                ? "border-[#A8541C] text-[#A8541C] font-semibold"
                : "border-transparent text-[#6B6055] hover:text-[#1A1612]"
            }`}
          >
            <Upload size={14} />
            Upload Custom Image
          </button>
          {currentImage && (
            <button
              onClick={() => setActiveTab("adjust")}
              className={`py-2 text-xs font-mono uppercase tracking-wider border-b-2 flex items-center gap-2 transition-colors ${
                activeTab === "adjust"
                  ? "border-[#A8541C] text-[#A8541C] font-semibold"
                : "border-transparent text-[#6B6055] hover:text-[#1A1612]"
              }`}
            >
              Focal & Crop Adjustments
            </button>
          )}
        </div>

        {/* Tab 1: Curated Field Archive */}
        {activeTab === "curated" && (
          <div className="p-6 overflow-y-auto space-y-4">
            {/* Filter Pills */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#1A1612] text-[#FBF8F1]"
                      : "bg-[#F5F0E6] text-[#6B6055] hover:text-[#1A1612]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Asset Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              {filteredAssets.map((asset) => {
                const isSelected = currentImage?.url === asset.url;
                return (
                  <div
                    key={asset.id}
                    onClick={() => {
                      onSelectImage({
                        id: asset.id,
                        url: asset.url,
                        caption: asset.title,
                        focalX: 50,
                        focalY: 50,
                        zoom: 1,
                        fit: "cover"
                      });
                      onClose();
                    }}
                    className={`group relative rounded border overflow-hidden cursor-pointer transition-all hover:shadow-lg ${
                      isSelected
                        ? "border-[#A8541C] ring-2 ring-[#A8541C]"
                        : "border-[rgba(26,22,18,0.12)] hover:border-[#1A1612]"
                    }`}
                  >
                    <div className="h-44 overflow-hidden bg-stone-100">
                      <img
                        src={asset.url}
                        alt={asset.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5 bg-white">
                      <p className="font-display text-xs font-medium text-[#1A1612] truncate">
                        {asset.title}
                      </p>
                      <p className="text-[10px] text-[#6B6055] font-mono truncate mt-0.5">
                        {asset.attribution}
                      </p>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-[#A8541C] text-white p-1 rounded-full shadow">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Upload */}
        {activeTab === "upload" && (
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-[#F5F0E6] flex items-center justify-center text-[#A8541C] border border-[#A8541C]/20">
              <Upload size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-medium text-[#1A1612]">
                Upload High-Resolution Artwork Photography
              </h3>
              <p className="text-sm text-[#6B6055] max-w-md">
                Select PNG, JPG, or WebP images from your computer. Aspect ratios will be preserved without distortion.
              </p>
            </div>
            <label className="cursor-pointer px-6 py-3 bg-[#1A1612] text-[#FBF8F1] rounded font-mono text-xs uppercase tracking-widest hover:bg-[#A8541C] transition-colors shadow-sm">
              <span>Choose Image File</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        )}

        {/* Tab 3: Crop and Focal Point Adjustments */}
        {activeTab === "adjust" && currentImage && (
          <div className="p-6 grid grid-cols-2 gap-8 items-center">
            {/* Live Preview Box */}
            <div className="h-[360px] rounded border overflow-hidden relative bg-stone-900 flex items-center justify-center">
              <img
                src={currentImage.url}
                alt={currentImage.caption || "Preview"}
                className="w-full h-full"
                style={{
                  objectFit: fit,
                  objectPosition: `${focalX}% ${focalY}%`,
                  transform: `scale(${zoom})`
                }}
              />
              {/* Target crosshair in center for focal reference */}
              <div
                className="absolute w-6 h-6 border-2 border-white/60 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 shadow"
                style={{ left: `${focalX}%`, top: `${focalY}%` }}
              />
            </div>

            {/* Adjustment Controls */}
            <div className="space-y-5">
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#6B6055] block mb-1">
                  Horizontal Focal Point ({focalX}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={focalX}
                  onChange={(e) => setFocalX(Number(e.target.value))}
                  className="w-full accent-[#A8541C]"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#6B6055] block mb-1">
                  Vertical Focal Point ({focalY}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={focalY}
                  onChange={(e) => setFocalY(Number(e.target.value))}
                  className="w-full accent-[#A8541C]"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#6B6055] block mb-1">
                  Image Zoom ({zoom.toFixed(1)}x)
                </label>
                <input
                  type="range"
                  min="1"
                  max="2"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#A8541C]"
                />
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#6B6055] block mb-1">
                  Object Fit Mode
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setFit("cover")}
                    className={`flex-1 py-1.5 rounded text-xs font-mono uppercase tracking-wider border ${
                      fit === "cover"
                        ? "bg-[#1A1612] text-white border-[#1A1612]"
                        : "bg-white text-[#6B6055] border-black/10"
                    }`}
                  >
                    Cover (Bleed)
                  </button>
                  <button
                    onClick={() => setFit("contain")}
                    className={`flex-1 py-1.5 rounded text-xs font-mono uppercase tracking-wider border ${
                      fit === "contain"
                        ? "bg-[#1A1612] text-white border-[#1A1612]"
                        : "bg-white text-[#6B6055] border-black/10"
                    }`}
                  >
                    Contain (Framed)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-[#6B6055] block mb-1">
                  Archival Caption
                </label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Deerskin perforated puppet in temple koothumadam"
                  className="w-full px-3 py-2 text-xs border rounded bg-white text-[#1A1612]"
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={handleSaveAdjustments}
                  className="w-full py-2.5 bg-[#A8541C] text-white font-mono text-xs uppercase tracking-wider rounded font-medium hover:bg-[#8D421A] transition-colors"
                >
                  Save Image Adjustments
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
