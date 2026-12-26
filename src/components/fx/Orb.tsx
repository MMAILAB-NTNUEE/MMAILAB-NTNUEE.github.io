import { ThinkingOrb, type OrbState } from 'thinking-orbs';

/** Decorative dotted orb. Follows the site theme and reduced-motion by itself. */
export default function Orb({ state }: { state: OrbState }) {
  return <ThinkingOrb state={state} size={64} theme="auto" aria-hidden="true" className="orb" />;
}
