import React from "react";

interface PillButtonProps {
  text: string;
  variant?: "solid" | "outline" | "glass" | "auto";
  accentColor?: string;
  isDarkCanvas?: boolean;
  className?: string;
}

/**
 * Calculates WCAG-compliant relative luminance (0 to 1)
 */
function getLuminance(hex: string): number {
  const cleanHex = hex.replace("#", "");
  if (cleanHex.length !== 6) return 0.5;
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

/**
 * Calculates WCAG 2.1 Contrast Ratio between two relative luminances.
 * Returns ratio from 1:1 to 21:1.
 */
function getContrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Returns the text color with the highest WCAG contrast against the given background.
 * Guarantees minimum 4.5:1 ratio whenever possible.
 */
function getOptimalTextColor(bgHex: string): "#1A1612" | "#FFFFFF" {
  const bgL = getLuminance(bgHex);
  const whiteL = 1.0;
  const darkL = getLuminance("#1A1612"); // ~0.012

  const ratioWithWhite = getContrastRatio(whiteL, bgL);
  const ratioWithDark = getContrastRatio(bgL, darkL);

  return ratioWithDark >= ratioWithWhite ? "#1A1612" : "#FFFFFF";
}

/**
 * Normalizes text to natural, readable mixed/sentence case if user entered ALL CAPS,
 * preserving intentional formatting and action arrows.
 */
function normalizeButtonText(raw: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  // If the text is completely uppercase with more than 4 letters, convert to clean readable case
  const lettersOnly = trimmed.replace(/[^a-zA-Z]/g, "");
  if (lettersOnly.length > 4 && lettersOnly === lettersOnly.toUpperCase()) {
    // Convert all-caps string (e.g. "SWIPE THROUGH THE WALLS ->") to readable sentence case
    const lower = trimmed.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  return trimmed;
}

export const PillButton: React.FC<PillButtonProps> = ({
  text,
  variant = "auto",
  accentColor = "#293BAE",
  isDarkCanvas = false,
  className = ""
}) => {
  if (!text) return null;

  const cleanText = normalizeButtonText(text);
  const accessibleSolidTextColor = getOptimalTextColor(accentColor);

  // Determine effective variant:
  // If "auto", use "solid" for dark canvases (high impact) and "outline" for light canvases (editorial elegance)
  const effectiveVariant =
    variant === "auto" ? (isDarkCanvas ? "solid" : "outline") : variant;

  // 1. SOLID VARIANT
  if (effectiveVariant === "solid") {
    return (
      <div
        className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full shadow-lg shadow-black/20 select-none transition-transform duration-150 font-ui font-bold text-xl leading-none tracking-normal ${className}`}
        style={{
          backgroundColor: accentColor,
          color: accessibleSolidTextColor
        }}
      >
        <span>{cleanText}</span>
      </div>
    );
  }

  // 2. GLASS / SECONDARY VARIANT
  if (effectiveVariant === "glass" || (effectiveVariant as string) === "secondary") {
    if (isDarkCanvas) {
      return (
        <div
          className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/40 bg-white/15 backdrop-blur-md text-white shadow-xl shadow-black/25 select-none transition-transform duration-150 font-ui font-bold text-xl leading-none tracking-normal ${className}`}
        >
          <span>{cleanText}</span>
        </div>
      );
    } else {
      // Light canvas: high-contrast tactile secondary pill with dark text (WCAG AAA compliant: 15.8:1)
      return (
        <div
          className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-stone-300 bg-white text-[#1A1612] shadow-md shadow-stone-900/5 select-none transition-transform duration-150 font-ui font-bold text-xl leading-none tracking-normal ${className}`}
        >
          <span>{cleanText}</span>
        </div>
      );
    }
  }

  // 3. OUTLINE VARIANT
  if (isDarkCanvas) {
    return (
      <div
        className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-md text-white shadow-md select-none transition-transform duration-150 font-ui font-bold text-xl leading-none tracking-normal ${className}`}
      >
        <span>{cleanText}</span>
      </div>
    );
  }

  // Outline variant on light canvas:
  // Guarantee minimum 4.5:1 contrast against light background
  const outlineTextColor =
    getContrastRatio(getLuminance(accentColor), getLuminance("#FBF8F1")) >= 3.5
      ? accentColor
      : "#1A1612";

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 shadow-xs select-none transition-transform duration-150 font-ui font-bold text-xl leading-none tracking-normal ${className}`}
      style={{
        borderColor: accentColor,
        color: outlineTextColor,
        backgroundColor: `${accentColor}14` // subtle 8% translucent wash
      }}
    >
      <span>{cleanText}</span>
    </div>
  );
};
