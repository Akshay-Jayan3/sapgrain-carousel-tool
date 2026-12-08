import React from "react";

interface PillButtonProps {
  text: string;
  variant?: "solid" | "outline" | "glass" | "auto" | "editorial" | "editorial-outline";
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
 * Normalizes text to natural, readable mixed/sentence case if user entered ALL CAPS,
 * while preserving intentional wording.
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
  const isSecondary = variant === "glass" || variant === "outline" || variant === "editorial-outline";
  const textColor = isSecondary
    ? isDarkCanvas ? "#FBF8F1" : "#3D352D"
    : getContrastRatio(getLuminance(accentColor), getLuminance(isDarkCanvas ? "#1A1612" : "#FBF8F1")) >= 4.5
      ? accentColor
      : "#1A1612";

  return (
    <div
      className={`inline-flex items-center border-b pb-2 select-none font-ui text-lg leading-relaxed ${isSecondary ? "font-medium" : "font-semibold"} ${className}`}
      style={{
        borderColor: isSecondary ? "transparent" : accentColor,
        color: textColor
      }}
    >
      <span>{cleanText}</span>
    </div>
  );
};
