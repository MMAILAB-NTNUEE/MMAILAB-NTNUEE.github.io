import type { ReactNode } from 'react';
import { BorderBeam } from 'border-beam';
import { useReducedMotion, useScale, useTheme } from './hooks';

interface Props {
  children?: ReactNode;
  radius?: number;
  strength?: number;
}

/** Rainbow light travelling along the border of a card. */
export default function Beam({ children, radius = 24, strength = 1 }: Props) {
  const theme = useTheme();
  const scale = useScale();
  const reduced = useReducedMotion();
  return (
    <BorderBeam
      size="md"
      colorVariant="colorful"
      theme={theme}
      strength={strength}
      borderRadius={radius * scale}
      duration={3.2}
      active={!reduced}
      className="beam"
    >
      {children}
    </BorderBeam>
  );
}
