import React from "react";

interface WaxSealProps {
  size?: number;
  color?: string;
  className?: string;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  size = 48,
  color = "#7A1D14",
  className = ""
}) => {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full shadow-sm select-none relative ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: color
      }}
      title="Sapgrain Studio Archival Seal"
    >
      {/* Irregular organic outer rim */}
      <div className="absolute inset-[2px] rounded-full border border-white/20" />
      <div className="absolute inset-[4px] rounded-full border border-black/20" />
    </div>
  );
};
