import React from "react";
import { AbsoluteFill } from "remotion";
import { StarField } from "./StarField";
import { COLORS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../shared/constants";

export const Nebula: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.deepSpace }}>
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <radialGradient id="nebula-purple" cx="30%" cy="40%">
          <stop offset="0%"   stopColor={COLORS.galaxyPurple} stopOpacity={0.35} />
          <stop offset="100%" stopColor={COLORS.deepSpace}    stopOpacity={0}    />
        </radialGradient>
        <radialGradient id="nebula-cyan" cx="70%" cy="65%">
          <stop offset="0%"   stopColor={COLORS.electricCyan} stopOpacity={0.2} />
          <stop offset="100%" stopColor={COLORS.deepSpace}    stopOpacity={0}   />
        </radialGradient>
      </defs>
      {/* nebula color washes */}
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#nebula-purple)" />
      <rect width={VIDEO_WIDTH} height={VIDEO_HEIGHT} fill="url(#nebula-cyan)"   />
      <StarField density="high" />
    </svg>
  </AbsoluteFill>
);
