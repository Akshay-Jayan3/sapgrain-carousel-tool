import React, { useState, useEffect, useRef, useCallback } from "react";
import { CarouselProject, SlideData, SlideImage, SlideLayoutType } from "./types/carousel";
import { STARTER_PROJECTS } from "./data/starterTemplates";
import { getLayoutDefinition } from "./data/layoutRegistry";
import { HeaderNav } from "./components/editor/HeaderNav";
import { SlideCanvas } from "./components/canvas/SlideCanvas";
import { SlideThumbnails } from "./components/editor/SlideThumbnails";
import { SlideEditorPanel } from "./components/editor/SlideEditorPanel";
import { LayoutPickerModal } from "./components/editor/LayoutPickerModal";
import { AssetLibraryModal } from "./components/editor/AssetLibraryModal";
import { AIGeneratorModal } from "./components/editor/AIGeneratorModal";
import { BrandSettingsModal } from "./components/editor/BrandSettingsModal";
import { BulkImportModal } from "./components/editor/BulkImportModal";
import { CanvasZoomDock } from "./components/canvas/CanvasZoomDock";
import {
  exportSingleSlidePNG,
  exportCarouselToZIP,
  exportCarouselToLinkedInPDF,
  exportProjectJSON,
  captureSlideElement,
  ExportProgress
} from "./services/exportService";

const STORAGE_KEY = "sapgrain_carousel_project_v1";

export function App() {
  // Load saved project from localStorage or default to Starter Project 1
  const [project, setProject] = useState<CarouselProject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not load from localStorage:", e);
    }
    return STARTER_PROJECTS[0];
  });

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [showSafeAreas, setShowSafeAreas] = useState<boolean>(false);
  const [showGrain, setShowGrain] = useState<boolean>(true);
  const [scale, setScale] = useState<number>(0.48);

  // Modal Visibility States
  const [isLayoutPickerOpen, setIsLayoutPickerOpen] = useState<boolean>(false);
  const [layoutPickerMode, setLayoutPickerMode] = useState<"change" | "add">("change");
  const [isAssetLibraryOpen, setIsAssetLibraryOpen] = useState<boolean>(false);
  const [isAIAgentOpen, setIsAIAgentOpen] = useState<boolean>(false);
  const [isBulkImportOpen, setIsBulkImportOpen] = useState<boolean>(false);
  const [isBrandSettingsOpen, setIsBrandSettingsOpen] = useState<boolean>(false);

  // Export Progress State
  const [exportProgress, setExportProgress] = useState<ExportProgress>({
    current: 0,
    total: 0,
    statusText: "",
    isExporting: false
  });

  // Reference to active slide canvas container for export
  const activeCanvasRef = useRef<HTMLDivElement | null>(null);
  // Viewport container ref for measuring bounds and mouse wheel zoom
  const viewportRef = useRef<HTMLDivElement | null>(null);

  // Auto-calculate optimal scale to fit screen completely
  const fitToScreen = useCallback(() => {
    if (!viewportRef.current) return;
    const paddingX = 64;
    const paddingY = 80;
    const availableW = viewportRef.current.clientWidth - paddingX;
    const availableH = viewportRef.current.clientHeight - paddingY;

    if (availableW <= 0 || availableH <= 0) return;

    const optimalScale = Math.min(availableW / 1080, availableH / 1350);
    // Clamp between 0.25 and 1.0
    const clamped = Math.max(0.25, Math.min(1.0, Number(optimalScale.toFixed(2))));
    setScale(clamped);
  }, []);

  // Initial fit on mount and on window resize
  useEffect(() => {
    // Initial calculation after layout render
    const timer = setTimeout(() => {
      fitToScreen();
    }, 100);

    const handleResize = () => {
      fitToScreen();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [fitToScreen]);

  // Zoom Increment / Decrement Helpers
  const handleZoomIn = () => {
    setScale((prev) => Math.min(1.5, Number((prev + 0.05).toFixed(2))));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(0.2, Number((prev - 0.05).toFixed(2))));
  };

  // Keyboard Shortcuts for Zoom & Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is currently typing in an input, textarea, or contentEditable
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      // Ctrl + Plus / = -> Zoom In
      if ((e.ctrlKey || e.metaKey) && (e.key === "=" || e.key === "+")) {
        e.preventDefault();
        handleZoomIn();
        return;
      }

      // Ctrl + Minus / - -> Zoom Out
      if ((e.ctrlKey || e.metaKey) && (e.key === "-" || e.key === "_")) {
        e.preventDefault();
        handleZoomOut();
        return;
      }

      // Ctrl + 0 or 'f' or 'F' -> Fit to Screen
      if (((e.ctrlKey || e.metaKey) && e.key === "0") || e.key === "f" || e.key === "F") {
        e.preventDefault();
        fitToScreen();
        return;
      }

      // Ctrl + 1 -> 100% Zoom
      if ((e.ctrlKey || e.metaKey) && e.key === "1") {
        e.preventDefault();
        setScale(1.0);
        return;
      }

      // Left Arrow / PageUp -> Previous Slide
      if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setActiveSlideIndex((prev) => Math.max(0, prev - 1));
        return;
      }

      // Right Arrow / PageDown -> Next Slide
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        setActiveSlideIndex((prev) => Math.min(project.slides.length - 1, prev + 1));
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fitToScreen, project.slides.length]);

  // Mouse Wheel Zoom Listener (Ctrl + Wheel or trackpad pinch)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      // Zoom with Ctrl key or trackpad pinch
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.03 : -0.03;
        setScale((prev) => Math.max(0.2, Math.min(1.5, Number((prev + delta).toFixed(2)))));
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // Auto-save project to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }, [project]);

  // Ensure active index is within bounds
  const currentSlide: SlideData = project.slides[activeSlideIndex] || project.slides[0];

  // Slide CRUD Actions
  const handleUpdateSlide = (updated: Partial<SlideData>) => {
    setProject((prev) => {
      const slides = [...prev.slides];
      slides[activeSlideIndex] = {
        ...slides[activeSlideIndex],
        ...updated
      };
      return { ...prev, slides, updatedAt: new Date().toISOString() };
    });
  };

  const handleUpdateProject = (updated: Partial<CarouselProject>) => {
    setProject((prev) => ({ ...prev, ...updated, updatedAt: new Date().toISOString() }));
  };

  const handleAddSlideWithLayout = (layoutId: SlideLayoutType) => {
    const layoutDef = getLayoutDefinition(layoutId);
    const newSlide: SlideData = {
      id: `slide-${Date.now()}`,
      slideIndex: project.slides.length + 1,
      layout: layoutId,
      eyebrow: layoutId === "close_sapgrain_cta" ? "THE STORY CONTINUES · SAPGRAIN" : "FIELD ARCHIVE · MONOGRAPH",
      headline: layoutId === "close_sapgrain_cta" ? "Carry this story a little further." : "A New Reflection on Material Craft",
      body: layoutId === "close_sapgrain_cta"
        ? "Meet the makers, materials, and living traditions behind this story in the Sapgrain field archive."
        : "Describe the observation, artisan technique, or philosophical insight.",
      highlight: layoutId === "close_sapgrain_cta" ? "a little further" : "Material Craft",
      theme: layoutDef.defaultTheme,
      accentData: layoutId === "close_sapgrain_cta"
        ? { ctaText: "Explore the field archive →", pillCta: { text: "Follow @sapgrain" } }
        : {},
      images: []
    };

    setProject((prev) => ({
      ...prev,
      slides: [...prev.slides, newSlide],
      updatedAt: new Date().toISOString()
    }));
    setActiveSlideIndex(project.slides.length);
  };

  const handleDuplicateSlide = (index: number) => {
    const target = project.slides[index];
    const duplicated: SlideData = {
      ...target,
      id: `slide-${Date.now()}`,
      headline: `${target.headline} (Copy)`
    };

    const newSlides = [...project.slides];
    newSlides.splice(index + 1, 0, duplicated);
    const reindexed = newSlides.map((s, idx) => ({ ...s, slideIndex: idx + 1 }));

    setProject((prev) => ({ ...prev, slides: reindexed, updatedAt: new Date().toISOString() }));
    setActiveSlideIndex(index + 1);
  };

  const handleDeleteSlide = (index: number) => {
    if (project.slides.length <= 1) {
      alert("A carousel must contain at least one slide.");
      return;
    }

    if (confirm("Are you sure you want to delete this slide?")) {
      const newSlides = project.slides.filter((_, idx) => idx !== index);
      const reindexed = newSlides.map((s, idx) => ({ ...s, slideIndex: idx + 1 }));

      setProject((prev) => ({ ...prev, slides: reindexed, updatedAt: new Date().toISOString() }));
      setActiveSlideIndex(Math.max(0, index - 1));
    }
  };

  const handleReorderSlides = (newSlides: SlideData[]) => {
    setProject((prev) => ({ ...prev, slides: newSlides, updatedAt: new Date().toISOString() }));
  };

  // Image Selection from Library
  const handleSelectImage = (image: SlideImage) => {
    handleUpdateSlide({
      images: [image]
    });
  };

  // New Blank Project
  const handleNewBlankProject = () => {
    if (confirm("Start a new blank carousel project?")) {
      const blank: CarouselProject = {
        id: `project-${Date.now()}`,
        title: "Untitled Sapgrain Carousel",
        category: "storytelling",
        pillar: "The Practice",
        description: "New editorial carousel project",
        status: "draft",
        aspectRatio: "4:5 (1080x1350)",
        width: 1080,
        height: 1350,
        slides: [
          {
            id: `slide-${Date.now()}-1`,
            slideIndex: 1,
            layout: "hook",
            eyebrow: "FIELD SURVEY · ISSUE 01",
            headline: "Enter Title of Your Carousel Hook",
            body: "Introductory premise connecting craft heritage and design.",
            highlight: "Carousel Hook",
            theme: "light",
            accentData: {},
            images: []
          }
        ],
        caption: {
          headline: "Untitled Project",
          body: "Field notes and reflections on traditional craft.",
          hashtags: ["#Sapgrain", "#CraftHeritage", "#ArtisanArchive"]
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setProject(blank);
      setActiveSlideIndex(0);
    }
  };

  // Export Handlers
  const handleExportSingle = async () => {
    if (!activeCanvasRef.current) return;
    setExportProgress({
      current: 1,
      total: 1,
      statusText: "Generating crisp 1080 × 1350 PNG export...",
      isExporting: true
    });
    try {
      await exportSingleSlidePNG(
        activeCanvasRef.current,
        currentSlide.slideIndex,
        project.title
      );
    } catch (err: any) {
      alert("Export failed: " + err.message);
    } finally {
      setExportProgress((p) => ({ ...p, isExporting: false }));
    }
  };

  const captureAllSlidesSequential = async (): Promise<string[]> => {
    const results: string[] = [];
    const originalIndex = activeSlideIndex;

    for (let i = 0; i < project.slides.length; i++) {
      setActiveSlideIndex(i);
      await new Promise((r) => setTimeout(r, 220));

      if (activeCanvasRef.current) {
        const dataUrl = await captureSlideElement(activeCanvasRef.current);
        results.push(dataUrl);
      }
    }

    setActiveSlideIndex(originalIndex);
    return results;
  };

  const handleExportZIP = async () => {
    setExportProgress({
      current: 1,
      total: project.slides.length,
      statusText: "Preparing batch slides capture...",
      isExporting: true
    });

    try {
      const dataUrls = await captureAllSlidesSequential();
      const renderers = dataUrls.map((url) => async () => url);
      await exportCarouselToZIP(renderers, project.title, setExportProgress);
    } catch (err: any) {
      alert("ZIP export failed: " + err.message);
      setExportProgress((p) => ({ ...p, isExporting: false }));
    }
  };

  const handleExportPDF = async () => {
    setExportProgress({
      current: 1,
      total: project.slides.length,
      statusText: "Preparing LinkedIn PDF document...",
      isExporting: true
    });

    try {
      const dataUrls = await captureAllSlidesSequential();
      const renderers = dataUrls.map((url) => async () => url);
      await exportCarouselToLinkedInPDF(renderers, project.title, setExportProgress);
    } catch (err: any) {
      alert("LinkedIn PDF export failed: " + err.message);
      setExportProgress((p) => ({ ...p, isExporting: false }));
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-white font-ui text-[#1A1612]">
      {/* ── 1. TOP RESPONSIVE HEADER NAVIGATION ─────────────────────── */}
      <HeaderNav
        project={project}
        onUpdateProject={handleUpdateProject}
        onSelectStarterProject={(preset) => {
          setProject(preset);
          setActiveSlideIndex(0);
          setTimeout(() => fitToScreen(), 50);
        }}
        onNewBlankProject={handleNewBlankProject}
        onOpenAIAgent={() => setIsAIAgentOpen(true)}
        onOpenBulkImport={() => setIsBulkImportOpen(true)}
        onOpenBrandSettings={() => setIsBrandSettingsOpen(true)}
        showSafeAreas={showSafeAreas}
        onToggleSafeAreas={() => setShowSafeAreas(!showSafeAreas)}
        showGrain={showGrain}
        onToggleGrain={() => setShowGrain(!showGrain)}
        onExportSingleSlide={handleExportSingle}
        onExportZIP={handleExportZIP}
        onExportPDF={handleExportPDF}
        onExportJSON={() => exportProjectJSON(project)}
        isExporting={exportProgress.isExporting}
      />

      {/* ── 2. THREE-PANE STUDIO WORKSPACE ──────────────────────────── */}
      <div className="flex-1 flex overflow-hidden relative bg-[#F8F9FA]">
        {/* LEFT PANE: Slide Window Library (PowerPoint / Word Navigation Pane) */}
        <SlideThumbnails
          slides={project.slides}
          activeSlideIndex={activeSlideIndex}
          onSelectSlide={setActiveSlideIndex}
          onReorderSlides={handleReorderSlides}
          onAddSlide={() => {
            setLayoutPickerMode("add");
            setIsLayoutPickerOpen(true);
          }}
          onDuplicateSlide={handleDuplicateSlide}
          onDeleteSlide={handleDeleteSlide}
        />

        {/* CENTER PANE: Canvas Viewport with Clean Background & Complete Visibility */}
        <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#F3F4F6] relative">
          <main
            ref={viewportRef}
            className="flex-1 overflow-auto flex p-6 sm:p-8 lg:p-10 select-none scrollbar-thin"
          >
            {/* Centering Wrapper: Uses margin:auto to guarantee uncropped centering & clean pan */}
            <div className="m-auto flex items-center justify-center py-4">
              <div className="shadow-2xl shadow-stone-900/20 rounded-md border border-stone-300/80 bg-white transition-all ring-1 ring-black/5">
                <SlideCanvas
                  slide={currentSlide}
                  totalSlides={project.slides.length}
                  contentType={project.category}
                  showSafeAreas={showSafeAreas}
                  showGrain={showGrain}
                  scale={scale}
                  interactive={true}
                  onUpdateSlide={handleUpdateSlide}
                  canvasRef={activeCanvasRef}
                />
              </div>
            </div>
          </main>

          {/* Sticky Bottom Dock Bar: Pinned directly below canvas, never overlaps content */}
          <CanvasZoomDock
            scale={scale}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onFitToScreen={fitToScreen}
            onSet100={() => setScale(1.0)}
            onChangeScale={setScale}
            currentSlideIndex={activeSlideIndex}
            totalSlides={project.slides.length}
            onPrevSlide={() => setActiveSlideIndex((prev) => Math.max(0, prev - 1))}
            onNextSlide={() => setActiveSlideIndex((prev) => Math.min(project.slides.length - 1, prev + 1))}
          />
        </div>

        {/* RIGHT PANE: Slide Editor Controls Panel */}
        <SlideEditorPanel
          slide={currentSlide}
          onUpdateSlide={handleUpdateSlide}
          onOpenLayoutPicker={() => {
            setLayoutPickerMode("change");
            setIsLayoutPickerOpen(true);
          }}
          onOpenAssetLibrary={() => setIsAssetLibraryOpen(true)}
        />
      </div>

      {/* ── 3. MODALS ───────────────────────────────────────────────── */}
      <LayoutPickerModal
        isOpen={isLayoutPickerOpen}
        onClose={() => setIsLayoutPickerOpen(false)}
        currentLayout={currentSlide.layout}
        mode={layoutPickerMode}
        onSelectLayout={(layoutId) => {
          if (layoutPickerMode === "change") {
            const layoutDef = getLayoutDefinition(layoutId);
            handleUpdateSlide({
              layout: layoutId,
              theme: layoutDef.defaultTheme
            });
          } else {
            handleAddSlideWithLayout(layoutId);
          }
        }}
      />

      <AssetLibraryModal
        isOpen={isAssetLibraryOpen}
        onClose={() => setIsAssetLibraryOpen(false)}
        currentImage={currentSlide.images?.[0] || null}
        onSelectImage={handleSelectImage}
      />

      <AIGeneratorModal
        isOpen={isAIAgentOpen}
        onClose={() => setIsAIAgentOpen(false)}
        onApplyProject={(newProject) => {
          setProject(newProject);
          setActiveSlideIndex(0);
          setTimeout(() => fitToScreen(), 50);
        }}
      />

      <BrandSettingsModal
        isOpen={isBrandSettingsOpen}
        onClose={() => setIsBrandSettingsOpen(false)}
      />

      <BulkImportModal
        isOpen={isBulkImportOpen}
        onClose={() => setIsBulkImportOpen(false)}
        currentProject={project}
        onApplyPopulatedProject={(newProject) => {
          setProject(newProject);
          setActiveSlideIndex(0);
          setTimeout(() => fitToScreen(), 50);
        }}
      />

      {/* ── 4. EXPORT PROGRESS OVERLAY ───────────────────────────────── */}
      {exportProgress.isExporting && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-lg shadow-2xl border border-stone-200 max-w-md w-full text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-[#A8541C] border-t-transparent animate-spin mx-auto" />
            <div>
              <h3 className="font-display text-xl font-medium text-stone-900">
                Exporting Publication Media
              </h3>
              <p className="text-xs font-mono text-stone-500 mt-1">
                {exportProgress.statusText}
              </p>
            </div>
            <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden border border-stone-200">
              <div
                className="bg-[#A8541C] h-full transition-all duration-300"
                style={{
                  width: `${(exportProgress.current / (exportProgress.total || 1)) * 100}%`
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
