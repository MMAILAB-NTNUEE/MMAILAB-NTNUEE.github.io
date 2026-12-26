import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ImageGenerationCycleEvent, ImageGenerationHandle } from 'img-fx';
import { useReducedMotion, useScale } from './hooks';

// Loaded only when the effect will actually run (it brings in three.js).
const ImageGeneration = lazy(() => import('img-fx').then((m) => ({ default: m.ImageGeneration })));

interface Props {
  /** Degraded image, shown first. */
  input: string;
  /** Restored image, shown last. */
  output: string;
  radius?: number;
}

/** If the effect cannot load or crashes, drop it and keep the plain image underneath. */
class Guard extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const HOLD_INPUT_MS = 1800;
const GIVE_UP_MS = 15000;

// Software-rendered WebGL is refused too: the effect would freeze the whole page there.
const hasFastWebGL = () => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
};

/**
 * Decorative tile for the homepage hero: pixels resolve into the degraded input, then into the restored result.
 * Without JavaScript or hardware WebGL, or with reduced motion, the restored result is simply shown.
 */
export default function Reveal({ input, output, radius = 16 }: Props) {
  const reduced = useReducedMotion();
  const scale = useScale();
  const fx = useRef<ImageGenerationHandle>(null);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [supported, setSupported] = useState(false);
  const [done, setDone] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [visible, setVisible] = useState<string | null>(null);
  // The pool holds one image at a time, which fixes the order: input, then output.
  const [pool, setPool] = useState(input);

  useEffect(() => setSupported(hasFastWebGL()), []);
  const animate = supported && !reduced && !done;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // If an image never appears, stop and leave the plain result on screen.
  // The effect pauses while scrolled away, so only count time without progress on screen.
  useEffect(() => {
    if (!animate || !onScreen) return;
    const giveUp = window.setTimeout(() => setDone(true), GIVE_UP_MS);
    return () => clearTimeout(giveUp);
  }, [animate, onScreen, visible]);

  const attach = (handle: ImageGenerationHandle | null) => {
    fx.current = handle;
    // Runs with null on unmount, before a new effect mounts, so no timer outlives its effect.
    clearTimeout(timer.current);
    if (!handle) return;
    timer.current = window.setTimeout(() => handle.triggerReveal({ hold: 'manual' }), 1100);
  };
  const attachRef = useRef(attach);

  const onCycle = ({ phase, src }: ImageGenerationCycleEvent) => {
    setVisible(phase === 'visible' ? src : null);
    if (phase !== 'visible') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (src === output) return setDone(true);
      setPool(output);
      fx.current?.triggerRegenerate({ durationMs: 1500 });
    }, src === output ? 300 : HOLD_INPUT_MS);
  };

  return (
    <div ref={root} className="reveal" style={{ borderRadius: `${radius / 16}rem` }}>
      <img src={output} alt="" loading="lazy" decoding="async" />
      {animate && (
        <Guard onFail={() => setSupported(false)}>
        <Suspense fallback={null}>
          <ImageGeneration
            ref={attachRef.current}
            preset="pixels-organic"
            theme="auto"
            images={pool}
            borderRadius={radius * scale}
            onCycle={onCycle}
            className="reveal-fx"
            aria-hidden="true"
          >
            <div className="reveal-fill" style={{ borderRadius: `${radius / 16}rem` }} />
          </ImageGeneration>
        </Suspense>
        </Guard>
      )}
    </div>
  );
}
