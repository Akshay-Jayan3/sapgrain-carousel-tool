import React, { useState } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  X,
  Keyboard,
  MousePointer
} from "lucide-react";

interface CanvasZoomDockProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToScreen: () => void;
  onSet100: () => void;
  onChangeScale: (scale: number) => void;
  currentSlideIndex: number;
  totalSlides: number;
  onPrevSlide: () => void;
  onNextSlide: () => void;
}

export const CanvasZoomDock: React.FC<CanvasZoomDockProps> = ({
  scale,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
  onSet100,
  onChangeScale,
  currentSlideIndex,
  totalSlides,
  onPrevSlide,
  onNextSlide
}) => {
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);

  const percentage = Math.round(scale * 100);

  return (
    <>
      {/* Sticky Bottom Dock Bar */}
      <footer className="h-11 border-t border-stone-200 bg-white px-3 sm:px-6 flex items-center justify-between select-none z-20 flex-shrink-0 shadow-xs">
        {/* Left: Slide Navigation */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            onClick={onPrevSlide}
            disabled={currentSlideIndex <= 0}
            title="Previous Slide (Left Arrow)"
            className="p-1 rounded hover:bg-stone-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-stone-700"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs font-mono font-semibold px-1 text-stone-800 min-w-[50px] text-center">
            {currentSlideIndex + 1} / {totalSlides}
          </span>
          <button
            onClick={onNextSlide}
            disabled={currentSlideIndex >= totalSlides - 1}
            title="Next Slide (Right Arrow)"
            className="p-1 rounded hover:bg-stone-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors text-stone-700"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Center: Zoom Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Zoom Out */}
          <button
            onClick={onZoomOut}
            title="Zoom Out (Ctrl -)"
            className="p-1.5 rounded hover:bg-stone-100 transition-colors text-stone-700"
          >
            <ZoomOut size={15} />
          </button>

          {/* Zoom Percentage Dropdown */}
          <select
            value={percentage}
            onChange={(e) => onChangeScale(Number(e.target.value) / 100)}
            className="bg-stone-100 text-xs font-mono font-bold text-stone-800 px-2 py-1 rounded hover:bg-stone-200 cursor-pointer focus:outline-none border border-stone-200"
            title="Change Zoom Scale"
          >
            <option value={30}>30%</option>
            <option value={35}>35%</option>
            <option value={40}>40%</option>
            <option value={45}>45%</option>
            <option value={50}>50%</option>
            <option value={55}>55%</option>
            <option value={65}>65%</option>
            <option value={75}>75%</option>
            <option value={100}>100%</option>
            {![30, 35, 40, 45, 50, 55, 65, 75, 100].includes(percentage) && (
              <option value={percentage}>{percentage}%</option>
            )}
          </select>

          {/* Zoom In */}
          <button
            onClick={onZoomIn}
            title="Zoom In (Ctrl +)"
            className="p-1.5 rounded hover:bg-stone-100 transition-colors text-stone-700"
          >
            <ZoomIn size={15} />
          </button>

          <div className="h-4 w-[1px] bg-stone-200 mx-1" />

          {/* Fit to Screen */}
          <button
            onClick={onFitToScreen}
            title="Fit Slide to Screen (Ctrl 0 or F)"
            className="px-2.5 py-1 rounded text-[11px] font-mono font-bold uppercase tracking-wider bg-stone-100 hover:bg-stone-200 text-stone-800 transition-colors flex items-center gap-1 border border-stone-200"
          >
            <Maximize2 size={12} className="text-[#A8541C]" />
            <span className="hidden sm:inline">Fit</span>
          </button>

          {/* 100% 1:1 Pixel Size */}
          <button
            onClick={onSet100}
            title="Actual Size 1080x1350 (Ctrl 1)"
            className="px-2 py-1 rounded text-[11px] font-mono font-bold hover:bg-stone-100 transition-colors text-stone-700 border border-transparent hover:border-stone-200"
          >
            100%
          </button>
        </div>

        {/* Right: Shortcuts Help Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            title="Keyboard & Mouse Controls Guide"
            className="p-1.5 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-1.5 text-xs"
          >
            <HelpCircle size={15} />
            <span className="hidden md:inline text-[11px] text-stone-500 font-medium">Shortcuts</span>
          </button>
        </div>
      </footer>

      {/* Keyboard & Mouse Shortcuts Guide Modal */}
      {showShortcuts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-stone-200 max-w-md w-full p-6 text-stone-800 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <Keyboard size={18} className="text-[#A8541C]" />
                <h3 className="font-display text-lg font-bold text-stone-900">
                  Canvas & Navigation Controls
                </h3>
              </div>
              <button
                onClick={() => setShowShortcuts(false)}
                className="p-1 rounded hover:bg-stone-100 text-stone-500"
              >
                <X size={16} />
              </button>
            </div>

            {/* Mouse Shortcuts */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A8541C] font-bold flex items-center gap-1.5">
                <MousePointer size={13} />
                <span>Mouse & Touchpad</span>
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-stone-50 p-3 rounded-lg border border-stone-100">
                <span className="text-stone-500">Ctrl + Mouse Wheel</span>
                <span className="font-bold text-stone-900 text-right">Zoom In / Out</span>
                <span className="text-stone-500">Pinch Trackpad</span>
                <span className="font-bold text-stone-900 text-right">Smooth Zoom</span>
                <span className="text-stone-500">Mouse Wheel</span>
                <span className="font-bold text-stone-900 text-right">Vertical Pan</span>
              </div>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A8541C] font-bold flex items-center gap-1.5">
                <Keyboard size={13} />
                <span>Keyboard Shortcuts</span>
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-stone-50 p-3 rounded-lg border border-stone-100">
                <span className="text-stone-500">Ctrl + Plus / =</span>
                <span className="font-bold text-stone-900 text-right">Zoom In (+5%)</span>
                <span className="text-stone-500">Ctrl + Minus / -</span>
                <span className="font-bold text-stone-900 text-right">Zoom Out (-5%)</span>
                <span className="text-stone-500">Ctrl + 0 or F</span>
                <span className="font-bold text-stone-900 text-right">Fit to Screen</span>
                <span className="text-stone-500">Ctrl + 1</span>
                <span className="font-bold text-stone-900 text-right">100% (1080px)</span>
                <span className="text-stone-500">Left / Right Arrows</span>
                <span className="font-bold text-stone-900 text-right">Prev / Next Slide</span>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                onClick={() => setShowShortcuts(false)}
                className="w-full py-2 bg-stone-900 text-white rounded font-mono text-xs uppercase tracking-wider hover:bg-[#A8541C] transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
