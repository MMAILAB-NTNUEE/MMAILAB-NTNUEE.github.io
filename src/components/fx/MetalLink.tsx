import { useEffect, useState } from 'react';
import { MetalFx } from 'metal-fx';
import { useReducedMotion, useTheme } from './hooks';

interface Props {
  href: string;
  label: string;
}

/** Primary button with a liquid-metal ring. The plain button is what the server sends. */
export default function MetalLink({ href, label }: Props) {
  const theme = useTheme();
  const paused = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState(false);
  useEffect(() => setMounted(true), []);

  const link = <a href={href} className="btn btn-primary">{label}</a>;
  if (!mounted) return <div style={{ display: 'inline-flex' }}>{link}</div>;
  return (
    // MetalFx clears the button's own background, so the fill goes on the wrapper.
    <MetalFx
      variant="button"
      preset="chromatic"
      theme={theme}
      paused={paused}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      style={{ background: hover ? 'var(--primary-hover)' : 'var(--primary)', borderRadius: '3.125rem' }}
    >
      {link}
    </MetalFx>
  );
}
