import React from "react";

interface HighlightTextProps {
  text: string;
  highlight?: string;
  highlightColor?: string; // e.g. #293BAE, #E96842, #C5D65B, #3D5A2A
  className?: string;
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

export const HighlightText: React.FC<HighlightTextProps> = ({
  text,
  highlight,
  highlightColor,
  className = "",
  highlightClassName = "font-semibold italic",
  as: Component = "span"
}) => {
  if (!highlight || !highlight.trim()) {
    return <Component className={className}>{text}</Component>;
  }

  const parts = text.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));

  return (
    <Component className={className}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === highlight.toLowerCase();
        if (isMatch) {
          return (
            <span
              key={index}
              className={highlightClassName}
              style={highlightColor ? { color: highlightColor } : { color: "var(--sg-brand, #293BAE)" }}
            >
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </Component>
  );
};
