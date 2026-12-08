import React from "react";
import { AbsoluteFill } from "remotion";
import { StarField } from "./StarField";
import { COLORS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export const DeepSpace: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.deepSpace }}>
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      {/* subtle gradient overlay to add depth */}
      <defs>
        <radialGradient id="space-depth" cx="50%" cy="40%">
          <stop offset="0%"   stopColor={COLORS.nebulaNavy} stopOpacity={0.4} />
          <stop offset="100%" stopColor={COLORS.deepSpace}  stopOpacity={0}   />
        </radialGradient>
      </defs>
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill={`url(#space-depth)`} />
      <StarField density="medium" />
    </svg>
  </AbsoluteFill>
);
