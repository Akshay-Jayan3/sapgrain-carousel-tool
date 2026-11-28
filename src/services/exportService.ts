import { toPng, toJpeg } from "html-to-image";
import JSZip from "jszip";
import { jsPDF } from "jspdf";
import confetti from "canvas-confetti";
import { CarouselProject, SlideData, StandardCarouselExportJSON } from "../types/carousel";

export interface ExportProgress {
  current: number;
  total: number;
  statusText: string;
  isExporting: boolean;
}

/**
 * Trigger browser file download via an invisible anchor
 */
export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement("a");
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Export single slide element to PNG data URL
 */
export async function captureSlideElement(element: HTMLElement): Promise<string> {
  return await toPng(element, {
    width: 1080,
    height: 1350,
    pixelRatio: 1.5, // Crisp retina quality without lag
    cacheBust: true,
    style: {
      transform: "scale(1)",
      transformOrigin: "top left"
    }
  });
}

/**
 * Export active single slide as PNG file
 */
export async function exportSingleSlidePNG(
  slideElement: HTMLElement,
  slideIndex: number,
  projectTitle: string
) {
  const dataUrl = await captureSlideElement(slideElement);
  const cleanTitle = projectTitle.replace(/[^a-z0-9_-]/gi, "_");
  const filename = `${cleanTitle}_slide_${String(slideIndex).padStart(2, "0")}.png`;
  downloadDataUrl(dataUrl, filename);
  confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
}

/**
 * Export entire carousel as multi-page LinkedIn PDF document (1080x1350 per page)
 */
export async function exportCarouselToLinkedInPDF(
  slideRenderers: (() => Promise<string>)[],
  projectTitle: string,
  onProgress?: (progress: ExportProgress) => void
) {
  const total = slideRenderers.length;
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "px",
    format: [1080, 1350],
    compress: true
  });

  for (let i = 0; i < total; i++) {
    if (onProgress) {
      onProgress({
        current: i + 1,
        total,
        statusText: `Rendering slide ${i + 1} of ${total} for LinkedIn PDF...`,
        isExporting: true
      });
    }

    const dataUrl = await slideRenderers[i]();

    if (i > 0) {
      pdf.addPage([1080, 1350], "portrait");
    }

    pdf.addImage(dataUrl, "PNG", 0, 0, 1080, 1350, undefined, "FAST");
  }

  const cleanTitle = projectTitle.replace(/[^a-z0-9_-]/gi, "_");
  pdf.save(`${cleanTitle}_LinkedIn_Carousel.pdf`);

  confetti({ particleCount: 80, spread: 90, origin: { y: 0.7 } });
  if (onProgress) {
    onProgress({
      current: total,
      total,
      statusText: "LinkedIn PDF export complete!",
      isExporting: false
    });
  }
}

/**
 * Export all slides as a ZIP archive containing individual PNGs
 */
export async function exportCarouselToZIP(
  slideRenderers: (() => Promise<string>)[],
  projectTitle: string,
  onProgress?: (progress: ExportProgress) => void
) {
  const total = slideRenderers.length;
  const zip = new JSZip();
  const cleanTitle = projectTitle.replace(/[^a-z0-9_-]/gi, "_");
  const folder = zip.folder(cleanTitle) || zip;

  for (let i = 0; i < total; i++) {
    if (onProgress) {
      onProgress({
        current: i + 1,
        total,
        statusText: `Processing slide ${i + 1} of ${total} for ZIP package...`,
        isExporting: true
      });
    }

    const dataUrl = await slideRenderers[i]();
    // remove data:image/png;base64,
    const base64Data = dataUrl.replace(/^data:image\/(png|jpeg);base64,/, "");
    const filename = `${String(i + 1).padStart(2, "0")}_slide.png`;
    folder.file(filename, base64Data, { base64: true });
  }

  if (onProgress) {
    onProgress({
      current: total,
      total,
      statusText: "Compressing ZIP archive...",
      isExporting: true
    });
  }

  const zipBlob = await zip.generateAsync({ type: "blob" });
  downloadBlob(zipBlob, `${cleanTitle}_Instagram_Carousel.zip`);

  confetti({ particleCount: 90, spread: 100, origin: { y: 0.7 } });
  if (onProgress) {
    onProgress({
      current: total,
      total,
      statusText: "ZIP archive download ready!",
      isExporting: false
    });
  }
}

/**
 * Export structured JSON format
 */
export function exportProjectJSON(project: CarouselProject) {
  const standard: StandardCarouselExportJSON = {
    carousel: {
      title: project.title,
      pillar: project.pillar || "The Practice",
      aspectRatio: "4:5 (1080x1350)",
      slides: project.slides.map((s) => ({
        slideIndex: s.slideIndex,
        layout: s.layout,
        eyebrow: s.eyebrow,
        headline: s.headline,
        body: s.body,
        highlight: s.highlight,
        theme: s.theme,
        accentData: s.accentData,
        images: s.images?.map((img) => ({
          url: img.url,
          caption: img.caption
        }))
      })),
      caption: project.caption
    }
  };

  const jsonStr = JSON.stringify(standard, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const cleanTitle = project.title.replace(/[^a-z0-9_-]/gi, "_");
  downloadBlob(blob, `${cleanTitle}_sapgrain_carousel.json`);
}
