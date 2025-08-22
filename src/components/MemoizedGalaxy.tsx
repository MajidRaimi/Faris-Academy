"use client";

import { memo } from 'react';
import Galaxy from './Galaxy';

interface MemoizedGalaxyProps {
  mouseRepulsion?: boolean;
  mouseInteraction?: boolean;
  density?: number;
  glowIntensity?: number;
  saturation?: number;
  hueShift?: number;
  speed?: number;
  twinkleIntensity?: number;
  rotationSpeed?: number;
}

const MemoizedGalaxy = memo(function MemoizedGalaxy(props: MemoizedGalaxyProps) {
  return <Galaxy {...props} />;
});

export default MemoizedGalaxy;